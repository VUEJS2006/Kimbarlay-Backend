import db from "../../config/db.js"
import { asyncHandel } from "../../middleware/asyncMiddleware.js"


export const domesticCarBooking = asyncHandel(async (req, res) => {
    try {

        let {
            trip_type,
            pickup,
            drop_off,
            date,
            time,
            passenger,
            passenger_badge,
            name,
            phone,
            note

        } = req.body;

        if (req.user.role !== "user") {
            return res.status(403).json({
                success: false,
                message: "Access denied!"
            });
        }

        if (!trip_type || !pickup || !drop_off || !date || !time || !passenger || !passenger_badge || !name || !phone) {
            return res.status(400).json({
                message: "All fields are required!",
                success: false
            });
        }

        const [data] = await db.query(
            `
             
            INSERT INTO domestic_cars
            (
            user_id,
            trip_type,
            pickup,
            drop_off,
            \`date\`,
            time,
            passenger,
            passenger_badge,
            name,
            phone,
            note
            )
            VALUES (?,?,?,?,?,?,?,?,?,?,?)

            `,
            [
                req.user.id,
                trip_type,
                pickup,
                drop_off,
                date,
                time,
                passenger,
                passenger_badge,
                name,
                phone,
                note
            ]
        )

        return res.status(201).json({
            success: true,
            message: "Booking created successfully.",
            booking_id: data.insertId,
        });

    } catch (error) {

        console.log(error);

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
});


export const domesticCarBookingList = asyncHandel(async (req, res) => {
    try {
        if (req.user.role !== "admin") {
            return res.status(403).json({
                success: false,
                message: "Access denied!"
            });
        }

        const [data] = await db.query(
            `
            SELECT
                b.id AS booking_id,
                b.user_id,
                b.trip_type,
                b.pickup,
                b.drop_off,
                DATE_FORMAT(b.\`date\`, '%d-%m-%Y') AS date,
                b.time,
                b.passenger,
                b.passenger_badge,
                b.name,
                b.phone,
                b.note,
                b.status,
                DATE_FORMAT(b.created_at, '%d-%m-%Y %H:%i:%s') AS created_at
            FROM domestic_cars b
            ORDER BY b.id DESC
            `
        );

        return res.status(200).json({
            success: true,
            message: "Booking List Success",
            data,
            count: data.length
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
});


export const domesticCarBookingApproved = asyncHandel(async (req, res) => {
    try {

        const { id } = req.params;
        if (req.user.role !== "admin") {
            return res.status(403).json({
                success: false,
                message: "Access denied!"
            });
        }
        const [booking] = await db.query("SELECT * FROM domestic_cars WHERE id = ?", [id]);
        if (booking.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Booking ID not found!"
            });
        }

        const [data] = await db.query("UPDATE domestic_cars SET status = 'approved' WHERE id = ?", [id])
        return res.status(200).json({
            success: true,
            message: "Car Booking Approved Successfully",
            data
        });


    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
})

export const domesticCarBookingCancelled = asyncHandel(async (req, res) => {
    try {

        const { id } = req.params;
        if (req.user.role !== "admin") {
            return res.status(403).json({
                success: false,
                message: "Access denied!"
            });
        }
        const [booking] = await db.query("SELECT * FROM domestic_cars WHERE id = ?", [id]);
        if (booking.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Booking ID not found!"
            });
        }

        const [data] = await db.query("UPDATE domestic_cars SET status = 'cancelled' WHERE id = ?", [id])
        return res.status(200).json({
            success: true,
            message: "Car Booking Cancelled Successfully",
            data
        });


    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
})


export const domesticCarBookingMobileList = asyncHandel(async (req, res) => {
    try {
        if (req.user.role !== "user") {
            return res.status(403).json({
                success: false,
                message: "Access denied!"
            });
        }

        const [data] = await db.query(
            `
            SELECT
                b.id AS booking_id,
                b.user_id,
                b.trip_type,
                b.pickup,
                b.drop_off,
                DATE_FORMAT(b.\`date\`, '%d-%m-%Y') AS date,
                b.time,
                b.passenger,
                b.passenger_badge,
                b.name,
                b.phone,
                b.note,
                b.status,
                DATE_FORMAT(b.created_at, '%d-%m-%Y %H:%i:%s') AS created_at
            FROM domestic_cars b
            WHERE b.user_id = ?
            ORDER BY b.id DESC
            `,
            [req.user.id]
        );

        return res.status(200).json({
            success: true,
            message: "Booking List Success",
            data,
            count: data.length
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

