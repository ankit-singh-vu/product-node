const { login } = require("../controllers/authController");
const userModel = require("../models/userModel");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

jest.mock("../models/userModel");
jest.mock("bcrypt");
jest.mock("jsonwebtoken");

describe("Login Controller", () => {

    let req;
    let res;

    beforeEach(() => {
        req = {
            body: {
                email: "ankit@test.com",
                password: "123456"
            }
        };

        res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn()
        };
    });

    afterEach(() => {
        jest.clearAllMocks();
    });

    test("should login successfully", async () => {

        const user = {
            name: "Ankit",
            email: "ankit@test.com",
            password: "hashedPassword"
        };

        userModel.findOne.mockReturnValue({
            lean: jest.fn().mockResolvedValue(user)
        });

        bcrypt.compare.mockResolvedValue(true);

        jwt.sign.mockReturnValue("jwt-token");

        await login(req, res);

        expect(userModel.findOne).toHaveBeenCalledWith({
            email: "ankit@test.com"
        });

        expect(bcrypt.compare).toHaveBeenCalledWith(
            "123456",
            "hashedPassword"
        );

        expect(jwt.sign).toHaveBeenCalledWith(
            {
                name: "Ankit",
                email: "ankit@test.com"
            },
            process.env.JWT_SIGNATURE
        );

        expect(res.json).toHaveBeenCalledWith({
            message: "login",
            data: {
                accessToken: "jwt-token"
            }
        });
    });

    test("should return 401 for invalid password", async () => {

        const user = {
            name: "Ankit",
            email: "ankit@test.com",
            password: "hashedPassword"
        };

        userModel.findOne.mockReturnValue({
            lean: jest.fn().mockResolvedValue(user)
        });

        bcrypt.compare.mockResolvedValue(false);

        await login(req, res);

        expect(res.status).toHaveBeenCalledWith(401);

        expect(res.json).toHaveBeenCalledWith({
            message: "Unauthorized"
        });

        expect(jwt.sign).not.toHaveBeenCalled();
    });

});