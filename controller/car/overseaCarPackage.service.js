import db from "../../config/db.js";
import { asyncHandel } from "../../middleware/asyncMiddleware.js";

export const packageCreate = asyncHandel(async (req, res) => {
    try {
        const {
            icon,
            title,
            is_popular,
            description_en,
            description_zh,
            guest,
            facilities,
            price,
            currency,
            price_unit
        } = req.body;

        if (!icon || !title || !description_en || !description_zh || !guest || !facilities || !price) {
            return res.status(400).json({
                success: false,
                message: "All fields are required!"
            });
        }

        const [data] = await db.query(
            `INSERT INTO overseas_car_packages
            (icon, title, is_popular, description_en, description_zh, guest, facilities, price, currency, price_unit)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [
                icon,
                title,
                is_popular,
                description_en,
                description_zh,
                guest,
                facilities,
                price,
                currency,
                price_unit
            ]
        );

        return res.status(201).json({
            message: "Package Create Success",
            success: true,
            data
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

export const packageList = asyncHandel(async (req, res) => {
    try {
        const [data] = await db.query(
            `SELECT
                id,
                icon,
                title,
                is_popular,
                description_en,
                description_zh,
                guest,
                facilities,
                price,
                currency,
                price_unit,
                DATE_FORMAT(created_at, '%d-%m-%Y') AS created_at
            FROM overseas_car_packages
            ORDER BY id DESC`
        );

        return res.status(200).json({
            message: "Package List Success",
            success: true,
            count: data.length,
            data
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

export const packageUpdate = asyncHandel(async (req, res) => {
    try {
        const { id } = req.params;
        const [packages] = await db.query(
            "SELECT * FROM overseas_car_packages WHERE id = ?",
            [id]
        );

        if (packages.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Package not found!"
            });
        }

        const currentPackage = packages[0];
        const {
            icon,
            title,
            is_popular,
            description_en,
            description_zh,
            guest,
            facilities,
            price,
            currency,
            price_unit
        } = req.body;

        const [data] = await db.query(
            `UPDATE overseas_car_packages SET
                icon = ?,
                title = ?,
                is_popular = ?,
                description_en = ?,
                description_zh = ?,
                guest = ?,
                facilities = ?,
                price = ?,
                currency = ?,
                price_unit = ?
            WHERE id = ?`,
            [
                icon ?? currentPackage.icon,
                title ?? currentPackage.title,
                is_popular ?? currentPackage.is_popular,
                description_en ?? currentPackage.description_en,
                description_zh ?? currentPackage.description_zh,
                guest ?? currentPackage.guest,
                facilities ?? currentPackage.facilities,
                price ?? currentPackage.price,
                currency ?? currentPackage.currency,
                price_unit ?? currentPackage.price_unit,
                id
            ]
        );

        return res.status(200).json({
            success: true,
            message: "Package Update Successfully",
            data
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

export const packageDelete = asyncHandel(async (req, res) => {
    try {
        const { id } = req.params;
        const [packages] = await db.query(
            "SELECT id FROM overseas_car_packages WHERE id = ?",
            [id]
        );

        if (packages.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Package not found!"
            });
        }

        await db.query(
            "DELETE FROM overseas_car_packages WHERE id = ?",
            [id]
        );

        return res.status(200).json({
            success: true,
            message: "Package Delete"
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

export const packageMobileList = asyncHandel(async (req, res) => {
    try {
        const [data] = await db.query(
            `SELECT
                id,
                icon,
                title,
                is_popular,
                description_en,
                description_zh,
                guest,
                facilities,
                price,
                currency,
                price_unit,
                DATE_FORMAT(created_at, '%d-%m-%Y') AS created_at
            FROM overseas_car_packages
            ORDER BY id DESC`
        );

        return res.status(200).json({
            message: "Package List Success",
            success: true,
            count: data.length,
            data
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
});
