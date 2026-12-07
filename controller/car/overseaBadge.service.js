import db from "../../config/db.js";
import { asyncHandel } from "../../middleware/asyncMiddleware.js";

export const badgeCreate = asyncHandel(async (req, res) => {
    try {
        const { icon, title } = req.body;

        if (!icon || !title) {
            return res.status(400).json({
                success: false,
                message: "All fields are required!"
            });
        }

        const [data] = await db.query(
            `INSERT INTO oversea_badges (icon, title)
            VALUES (?, ?)`,
            [icon, title]
        );

        return res.status(201).json({
            message: "Badge Create Success",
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

export const badgeList = asyncHandel(async (req, res) => {
    try {
        const [data] = await db.query(
            `SELECT
                id,
                icon,
                title,
                DATE_FORMAT(created_at, '%d-%m-%Y') AS created_at
            FROM oversea_badges
            ORDER BY id DESC`
        );

        return res.status(200).json({
            message: "Badge List Success",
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

export const badgeUpdate = asyncHandel(async (req, res) => {
    try {
        const { id } = req.params;
        const [badges] = await db.query(
            "SELECT * FROM oversea_badges WHERE id = ?",
            [id]
        );

        if (badges.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Badge not found!"
            });
        }

        const currentBadge = badges[0];
        const { icon, title } = req.body;
        const [data] = await db.query(
            `UPDATE oversea_badges
            SET icon = ?, title = ?
            WHERE id = ?`,
            [
                icon ?? currentBadge.icon,
                title ?? currentBadge.title,
                id
            ]
        );

        return res.status(200).json({
            success: true,
            message: "Badge Update Successfully",
            data
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

export const badgeDelete = asyncHandel(async (req, res) => {
    try {
        const { id } = req.params;
        const [badges] = await db.query(
            "SELECT id FROM oversea_badges WHERE id = ?",
            [id]
        );

        if (badges.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Badge not found!"
            });
        }

        await db.query(
            "DELETE FROM oversea_badges WHERE id = ?",
            [id]
        );

        return res.status(200).json({
            success: true,
            message: "Badge Delete"
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

export const badgeMobileList = asyncHandel(async (req, res) => {
    try {
        const [data] = await db.query(
            `SELECT
                id,
                icon,
                title,
                DATE_FORMAT(created_at, '%d-%m-%Y') AS created_at
            FROM oversea_badges
            ORDER BY id DESC`
        );

        return res.status(200).json({
            message: "Badge List Success",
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
