const { Builder, By, until } = require("selenium-webdriver");

(async function loginTest() {
  // Launch browser (Chrome)
  let driver = await new Builder().forBrowser("chrome").build();

  try {
    // Navigate to login page
    await driver.get("https://practicetestautomation.com/practice-test-login/");

    // Wait for page to load
    await driver.wait(until.elementLocated(By.id("username")), 5000);

    // Enter username
    await driver.findElement(By.id("username")).sendKeys("student");

    // Enter password
    await driver.findElement(By.id("password")).sendKeys("Password123");

    // Click login button
    await driver.findElement(By.id("loginBtn")).click();

    // Wait for dashboard or confirmation element
    await driver.wait(until.elementLocated(By.id("dashboard")), 5000);

    console.log("✔ Login test passed!");

  } catch (error) {
    console.error("❌ Login test failed:", error);
  } finally {
    // Close browser
    await driver.quit();
  }
})();
