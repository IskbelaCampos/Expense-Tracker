const bcrypt = require("bcryptjs");
const User = require("../../src/models/User");
const authService = require("../../src/services/authService");

jest.mock("bcryptjs");
jest.mock("../../src/models/User", () => ({
  findOne: jest.fn(),
  create: jest.fn()
}));

describe("authService.register", () => {
  const originalEnv = process.env;

  beforeEach(() => {
    jest.clearAllMocks();
    process.env = { ...originalEnv, JWT_SECRET: "test-secret" };
  });

  afterAll(() => {
    process.env = originalEnv;
  });

  it("throws 400 when password has fewer than 8 characters", async () => {
    await expect(
      authService.register({ name: "Ana", email: "ana@mail.com", password: "1234567" })
    ).rejects.toMatchObject({
      statusCode: 400,
      invalidFields: ["password"],
      message: "Password must be at least 8 characters long."
    });

    expect(User.findOne).not.toHaveBeenCalled();
  });

  it("throws 409 when email is already in use", async () => {
    User.findOne.mockResolvedValue({ _id: "existing-user" });

    await expect(
      authService.register({ name: "Ana", email: "ana@mail.com", password: "12345678" })
    ).rejects.toMatchObject({
      statusCode: 409,
      message: "Email already in use."
    });
  });

  it("creates user with hashed password and returns created id", async () => {
    User.findOne.mockResolvedValue(null);
    bcrypt.hash.mockResolvedValue("hashed-password");
    User.create.mockResolvedValue({ _id: "507f1f77bcf86cd799439011" });
    const result = await authService.register({
      name: "Ana",
      email: "ana@mail.com",
      password: "12345678"
    });

    expect(bcrypt.hash).toHaveBeenCalledWith("12345678", 10);
    expect(User.create).toHaveBeenCalledWith({
      name: "Ana",
      email: "ana@mail.com",
      password: "hashed-password"
    });
    expect(result).toEqual({ id: "507f1f77bcf86cd799439011" });
  });
});
