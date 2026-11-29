import db from "../config/db.js";

export const getAllCheckIn = async ( req , res ) => {
    try {
        const [rows] = await db.execute('SELECT * FROM check_in_requests ORDER BY id DESC')

        res.status(200).json({
            status : true,
            message: 'All check-in-requests are here.',
            data : rows
        });

    } catch(err) {
        return res.status(500).json({
            status : false,
            message: err.message
        });
    }
}


export const getEachCheckIn= async ( req , res ) => {
    try {
        const id = req.user.id;
        const [bookings] = await db.query("SELECT * FROM bookings WHERE user_id = ?", [id]);
        if(!bookings || !bookings.length) return req.status(200).json({ status : true , message : "No booking yet" , data : null})
        const bookingIds = bookings.map(item => item.id);

        const [rows] = await db.execute(`SELECT * FROM check_in_requests WHERE booking_id IN (?)` , bookingIds)
       

        res.status(200).json({
            status : true,
            message: 'Your check-in-request is here.',
            data : rows
        });

    } catch(err) {
        return res.status(500).json({
            status : false,
            message: err.message
        });
    }
}

const allowedSeatPreference = [ 'WINDOW', 'AISLE', 'FRONT_ROW', 'SIT_TOGETHER', 'ANY' ]
const allowedStatuses = [ 'PENDING' , 'PROCESSING' , 'CONFIRMED', 'REJECTED' ]

export const createAirCheckIn = async (req , res) => {
    try {
        const { booking_id , seat_preference, remark } = req.body;
        const id = req.user.id;

        const isValid = booking_id && seat_preference;
        if(!isValid) {
            return res.status(400).json({
                status : false,
                message : "booking_id and seat_preference are required"
            })
        }

        if(!allowedSeatPreference.includes(seat_preference)) {
            return res.status(400).json({
                status : false,
                message : "seat_preference must be one of " + allowedSeatPreference.join(" , ") + ": your seat_preference is : " + seat_preference
            })
        }

        const [bookings] = await db.query("SELECT * FROM bookings WHERE id = ? AND user_id = ?", [booking_id , id]);

        if(!bookings || !bookings[0]) {
            return res.status(400).json({
                status : false,
                message : `Invalid booking_id [${booking_id}] Or Not your booking : booking does not exit in database.`
            })
        }

        const [alreadyCheckInRequests] = await db.query("SELECT * FROM check_in_requests WHERE booking_id = ? AND status IN ('PENDING', 'PROCESSING', 'CONFIRMED')", [booking_id]);

        if(alreadyCheckInRequests && alreadyCheckInRequests.length) {
            return res.status(400).json({
                status : false,
                message : `Your booking is already requested.`
            })
        }

        const query = `
            INSERT INTO check_in_requests (
                booking_id , seat_preference, remark
            ) VALUES (?, ?, ?)
        `;

        const [result] = await db.execute(query, [ booking_id , seat_preference, remark ]);

        const [rows] = await db.execute('SELECT * FROM check_in_requests WHERE id = ?', [result.insertId]);

        res.status(201).json({
            status : true,
            message: 'Check-in is successfully requested',
            data : rows[0]
        });

    } catch(err) {
        console.error(err);
        return res.status(500).json({
            status : false,
            message: err.message
        });
    }
}

export const processCheckInRequest = async (req , res) => {
    try {
        const { id , assigned_seat , service_fee , status  } = req.body;

        const isValid = id && status;
        if(!isValid) {
            return res.status(400).json({
                status : false,
                message : "id and status are required"
            });
        }

        if (!status || !allowedStatuses.includes(status.toUpperCase())) {
            return res.status(400).json({
                status : false,
                message: `Invalid status. Allowed values: ${allowedStatuses.join(' , ')}`
            });
        }

        const query = `UPDATE check_in_requests SET assigned_seat = ? , service_fee = ? , status = ? , processed_at = CURRENT_TIMESTAMP WHERE id = ?`;
        const [result] = await db.execute(query, [ assigned_seat , service_fee , status.toUpperCase(), id]);

        if (result.affectedRows === 0) {
            return res.status(404).json({
                status : false,
                message: `Invalid id [${id}] : request does not exit in database.`
            });
        }

        const [data] = await db.execute('SELECT * FROM check_in_requests WHERE id = ?', [id]);

        return res.status(200).json({
            status: true,
            message: 'check-in is processed successfully',
            data
        });

    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
}

export const deleteCheckInRequest = async ( req , res ) => {
    try {
        const { id } = req.params;
        const query = `DELETE FROM check_in_requests WHERE id = ?`;
        const [result] = await db.execute(query, [id]);

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Check-in-request not found' });
        }

        return res.status(200).json({ 
            status : true,
            message: 'Check-in-request is deleted successfully'
         });
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
}