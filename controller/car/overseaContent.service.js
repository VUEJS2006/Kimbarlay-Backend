import db from "../../config/db.js";
import { asyncHandel } from "../../middleware/asyncMiddleware.js";

export const contentCreate = asyncHandel(async (req, res) => {
    try {
        const { heading, paragraph, we_chat, phone, what_app, viber } = req.body;

        if (!heading || !paragraph || !phone) {
            return res.status(400).json({
                success: false,
                message: "All fields are required!"
            });
        }

        const [data] = await db.query(
            `INSERT INTO oversea_contents
            (heading, paragraph, we_chat, phone, what_app, viber)
            VALUES (?, ?, ?, ?, ?, ?)`,
            [heading, paragraph, we_chat, phone, what_app, viber]
        );

        return res.status(201).json({
            message: "COntent Create Success",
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

export const contentList = asyncHandel(async (req, res) => {
    try {
        const [data] = await db.query(
            `SELECT
                id,
                heading,
                paragraph,
                we_chat,
                phone,
                what_app,
                viber,
                DATE_FORMAT(created_at, '%d-%m-%Y') AS created_at
            FROM oversea_contents
            ORDER BY id DESC`
        );

        return res.status(200).json({
            message: "Content List Success",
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

export const contentUpdate = asyncHandel(async (req, res) => {
    try {
        const { id } = req.params;
        const [contents] = await db.query(
            "SELECT * FROM oversea_contents WHERE id = ?",
            [id]
        );

        if (contents.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Content not found!"
            });
        }

        const currentContent = contents[0];
        const { heading, paragraph, we_chat, phone, what_app, viber } = req.body;
        const [data] = await db.query(
            `UPDATE oversea_contents SET
                heading = ?,
                paragraph = ?,
                we_chat = ?,
                phone = ?,
                what_app = ?,
                viber = ?
            WHERE id = ?`,
            [
                heading ?? currentContent.heading,
                paragraph ?? currentContent.paragraph,
                we_chat ?? currentContent.we_chat,
                phone ?? currentContent.phone,
                what_app ?? currentContent.what_app,
                viber ?? currentContent.viber,
                id
            ]
        );

        return res.status(200).json({
            success: true,
            message: "Content Update Successfully",
            data
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

export const contentDelete = asyncHandel(async (req, res) => {
    try {
        const { id } = req.params;
        const [contents] = await db.query(
            "SELECT id FROM oversea_contents WHERE id = ?",
            [id]
        );

        if (contents.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Content not found!"
            });
        }

        await db.query(
            "DELETE FROM oversea_contents WHERE id = ?",
            [id]
        );

        return res.status(200).json({
            success: true,
            message: "Content Delete"
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

export const contentMobileList = asyncHandel(async (req, res) => {
    try {
        const [data] = await db.query(
            `SELECT
                id,
                heading,
                paragraph,
                we_chat,
                phone,
                what_app,
                viber,
                DATE_FORMAT(created_at, '%d-%m-%Y') AS created_at
            FROM oversea_contents
            ORDER BY id DESC`
        );

        return res.status(200).json({
            message: "Content List Success",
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
