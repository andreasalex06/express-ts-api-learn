import type { Request, Response } from "express";

export const getProfile = (_req: Request, res: Response) => {
    return res.json({
        name: "andreas alex",
        email: "andreas@gmail.com"
    })
}

export const getName = (req: Request, res: Response) => {
    const {name} = req.params;

    return res.json({
        name: name
    })
}

export const loginPost = (req: Request, res: Response): void => {
    const {email, password} = req.body;

    if (email !== "andre@gmail.com" || password !== "1234") {
        res.json({
            message: "password atau email anda salah"
        })
    }

    res.json({
        message: `user login dengan email ${email}`
    })
}