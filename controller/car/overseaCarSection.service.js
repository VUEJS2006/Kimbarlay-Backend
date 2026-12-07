
import db from "../../config/db.js";
import { asyncHandel } from "../../middleware/asyncMiddleware.js";




export const sectionCreate = asyncHandel(async (req, res) => {
    try {

        const { title, subtitle } = req.body;

        if (!title || !subtitle) {
            return res.status(400).json({
                success: false,
                message: "All fields are required!"
            });
        }


        const [data] = await db.query(
            `
            INSERT INTO overseas_car_sections  (title,subtitle) VALUES (?,?)
            `,
            [
                title, subtitle
            ]
        )
        return res.status(201).json({
            message: "Section Create Success",
            success: true,
            data
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
})

export const sectionList = asyncHandel(async (req, res) => {
    try {

        const [data] = await db.query(
            `
            SELECT 
            id,
            title,
            subtitle,
            DATE_FORMAT(
            created_at,
            '%d-%m-%Y'
            ) AS created_at

            FROM 
            overseas_car_sections 
            ORDER BY id DESC 
            `
        )
        return res.status(200).json({
            message: "Section List Success",
            success: true,
            count: data.length,
            data: data
        });


    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
})

export const sectionUpdate = asyncHandel(async (req, res) => {
    try {

        const { id } = req.params;

        const [sections] = await db.query("SELECT * FROM overseas_car_sections  WHERE id = ?", [id]);

        if (sections.length === 0) {
            return res.status(404).json({
                message: "Section not found!",
                success: false
            });
        }

        const title = req.body.title ?? sections[0].title;
        const subtitle = req.body.subtitle ?? sections[0].subtitle;



        const [data] = await db.query(
            `
            UPDATE overseas_car_sections  SET 
            title = ?,
            subtitle = ?
            WHERE id = ?
            `,
            [
                title,
                subtitle,
                id
            ]
        );
        return res.status(200).json({
            success: true,
            message: "Section  Update Successfully",
            data
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
})

export const sectionDelete = asyncHandel(async (req, res) => {
    try {

        const { id } = req.params;
        const [sections] = await db.query(
            `
            SELECT *
            FROM overseas_car_sections 
            WHERE id = ?
            `,
            [id]
        );

        if (sections.length === 0) {
            return res.status(404).json({
                message: "Section not found!",
                success: false
            });
        }

        await db.query(
            `
            DELETE FROM overseas_car_sections 
            WHERE id = ?
            `,
            [id]
        );

        return res.status(200).json({
            success: true,
            message: "Section Delete"
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
})

export const sectionMobileList = asyncHandel(async (req, res) => {
    try {

        const [data] = await db.query(
            `
            SELECT 
            id,
            title,
            subtitle,
            DATE_FORMAT(
            created_at,
            '%d-%m-%Y'
            ) AS created_at

            FROM 
            overseas_car_sections 
            ORDER BY id DESC 
            `
        )
        return res.status(200).json({
            message: "Section List Success",
            success: true,
            count: data.length,
            data: data
        });


    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
})