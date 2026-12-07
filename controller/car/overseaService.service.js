import db from "../../config/db.js";
import { asyncHandel } from "../../middleware/asyncMiddleware.js";

export const serviceCreate = asyncHandel(async (req, res) => {
    try {
        const { icon, title, color, description_en, description_zh } = req.body;

        if (!title || !icon || !color) {
            return res.status(400).json({
                success: false,
                message: "All fields are required!"
            });
        }

        const [data] = await db.query(
            `INSERT INTO oversea_services
            (icon, title, color, description_en, description_zh)
            VALUES (?, ?, ?, ?, ?)`,
            [icon, title, color, description_en, description_zh]
        );

        return res.status(201).json({
            message: "Service Create Success",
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

export const serviceList = asyncHandel(async (req, res) => {
    try {
        const [data] = await db.query(
            `SELECT
                id,
                icon,
                title,
                color,
                description_en,
                description_zh,
                DATE_FORMAT(created_at, '%d-%m-%Y') AS created_at
            FROM oversea_services
            ORDER BY id DESC`
        );

        return res.status(200).json({
            message: "Service List Success",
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

export const serviceUpdate = asyncHandel(async (req, res) => {
    try {
        const { id } = req.params;
        const [services] = await db.query(
            "SELECT * FROM oversea_services WHERE id = ?",
            [id]
        );

        if (services.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Service not found!"
            });
        }

        const currentService = services[0];
        const { icon, title, color, description_en, description_zh } = req.body;

        const [data] = await db.query(
            `UPDATE oversea_services SET
                icon = ?,
                title = ?,
                color = ?,
                description_en = ?,
                description_zh = ?
            WHERE id = ?`,
            [
                icon ?? currentService.icon,
                title ?? currentService.title,
                color ?? currentService.color,
                description_en ?? currentService.description_en,
                description_zh ?? currentService.description_zh,
                id
            ]
        );

        return res.status(200).json({
            success: true,
            message: "Service Update Successfully",
            data
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

export const serviceDelete = asyncHandel(async (req, res) => {
    try {
        const { id } = req.params;
        const [services] = await db.query(
            "SELECT id FROM oversea_services WHERE id = ?",
            [id]
        );

        if (services.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Service not found!"
            });
        }

        await db.query(
            "DELETE FROM oversea_services WHERE id = ?",
            [id]
        );

        return res.status(200).json({
            success: true,
            message: "Service Delete"
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

export const serviceMobileList = asyncHandel(async (req, res) => {
    try {
        const [data] = await db.query(
            `SELECT
                id,
                icon,
                title,
                color,
                description_en,
                description_zh,
                DATE_FORMAT(created_at, '%d-%m-%Y') AS created_at
            FROM oversea_services
            ORDER BY id DESC`
        );

        return res.status(200).json({
            message: "Service List Success",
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
