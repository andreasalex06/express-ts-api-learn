export const getProfile = (_req, res) => {
    return res.json({
        name: "andreas alex",
        email: "andreas@gmail.com"
    });
};
export const getName = (req, res) => {
    const { name } = req.params;
    return res.json({
        name: name
    });
};
export const loginPost = (req, res) => {
    const { name, email } = req.body;
    res.json({
        message: `user login dengan nama ${name} dan email ${email}`
    });
};
//# sourceMappingURL=userControllers.js.map