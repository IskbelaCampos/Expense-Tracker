const User = require("../../src/models/User");

describe("User model schema", () => {
  it("defines default status as active", () => {
    expect(User.schema.path("status").defaultValue).toBe("active");
  });

  it("requires minimum password length of 8", () => {
    expect(User.schema.path("password").options.minlength).toBe(8);
  });
});
