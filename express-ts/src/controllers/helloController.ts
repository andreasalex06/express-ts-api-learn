import type { Request, Response } from "express";

export const getHello = (_req: Request, res: Response) => {
    return res.send("Hello World")
}

