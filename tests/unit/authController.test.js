const authController = require("../../src/controllers/authController");
const authService = require("../../src/services/authService");

jest.mock("../../src/services/authService");

const createMockRes = () => {
  const res = {};
  res.status = jest.fn().mockReturnValue(res);
  res.json = jest.fn().mockReturnValue(res);
  return res;
};

describe("authController.register", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("returns 400 with invalidFields when required fields are missing", async () => {
    const req = { body: { email: "user@mail.com" } };
    const res = createMockRes();
    const next = jest.fn();

    await authController.register(req, res, next);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({
      message: "Required fields are missing or invalid.",
      invalidFields: ["name", "password"]
    });
    expect(authService.register).not.toHaveBeenCalled();
    expect(next).not.toHaveBeenCalled();
  });

  it("returns 201 and created user id when registration succeeds", async () => {
    const req = { body: { name: "Ana", email: "ana@mail.com", password: "12345678" } };
    const res = createMockRes();
    const next = jest.fn();
    authService.register.mockResolvedValue({ id: "abc123" });

    await authController.register(req, res, next);

    expect(authService.register).toHaveBeenCalledWith(req.body);
    expect(res.status).toHaveBeenCalledWith(201);
    expect(res.json).toHaveBeenCalledWith({ id: "abc123" });
    expect(next).not.toHaveBeenCalled();
  });
});
