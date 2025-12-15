const z = require("zod")



//   const {userName, email, password} = req.body
exports.userBodySchema = z.object({
    userName: z.string(),
    email: z.string(),
    password: z.string().min(6)
})