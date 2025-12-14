// src/resolvers.js

const resolvers = {
    Query: {
        specializations: async (parent, { city }, context) => {
            const res = await context.pool.query(
                `select distinct
                s.id, s.name 
                from specialities s
                join doctors d on d.specialty_id = s.id
                where lower(d.city) = lower($1)`,
                [city]
            );

            return res.rows;
        },

        doctorsBySpecialty: async(parent, { city, specialtyId }, context) => {
            const res = await context.pool.query(
                `select
                d.id, 
                d.name,
                d.city, 
                d.contact_phone as contact, 
                avg(r.score) as rating
                from doctors d
                join specialities s on d.specialty_id = s.id
                left join ratings r on d.id = r.doctor_id
                where lower(d.city) = lower($1) and d.specialty_id = $2
                group by d.id
                order by rating desc`,
                [city, specialtyId]
            );
            return res.rows.map(row => ({
                ...row,
                rating: row.rating ? parseFloat(row.rating) : null
            }));
        },
    },
    Mutation: {
        rateDoctor: async (parent, { doctorId, score }, context) => {
            await context.pool.query(
                `insert into
                ratings 
                (doctor_id, score)
                values
                ($1, $2)`,
                [doctorId, score]
            );
            
            const res = await context.pool.query(
                `select
                d.id,
                d.name,
                d.city,
                d.contact_phone as contact,
                avg(r.score) as rating 
                from doctors d
                left join ratings r on d.id = r.doctor_id
                where d.id = $1
                group by d.id`,
                [doctorId]
            );
            
            const docObject = res.rows[0];

            return {
                ...docObject,
                rating: docObject.rating? parseFloat(docObject.rating) : null
            };
        }
    }
}

module.exports = resolvers;