describe("API User Tests", () => {
  let username;
  let apiData;

  before(() => {
    cy.fixture("apiData").then((data) => {
      username = `${data.usernamePrefix}_${Date.now()}`;
      apiData = data;

      cy.wrap({
        id: Date.now(),
        username: username,
        firstName: data.firstname,
        lastName: data.lastname,
        email: data.email,
        password: data.password,
        phone: data.phone,
        userStatus: 1
      }).as("userPayload");
    });
  });

  it("POST /user – creates a new user", function () {
    cy.request("POST", apiData.baseUrl + "/user", this.userPayload)
      .then((res) => {
        expect(res.status).to.be.oneOf([200, 201]);
      });
  });

  it("GET /user/{username} – verifies the user", () => {
    cy.fixture("apiData").then((data) => {
      cy.request(apiData.baseUrl + `/user/${username}`)
        .then((res) => {
          expect(res.status).to.eq(200);
          expect(res.body.username).to.eq(username);
          expect(res.duration).to.be.lessThan(data.maxResponseTime);
        });
    });
  });
});