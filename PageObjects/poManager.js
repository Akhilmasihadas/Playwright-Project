const { Signup } = require("./Signup");
const { Login } = require("./login");
const { AddToCartOK } = require("./AddToCartOK");
const { PhoneCategory } = require("./phoneCategory");
const { MonitorCategory } = require("./monitorCategory");

class PoManager {

    constructor(page) {
        this.page = page;
        this.signup = new Signup(page);
        this.login = new Login(page);
        this.addToCartOK = new AddToCartOK(page);
        this.phoneCategory = new PhoneCategory(page);
        this.monitorCategory = new MonitorCategory(page);
    }
    getSignupPage() {
        return this.signup;
    }
    getLoginPage() {
        return this.login;
    }
    getAddToCartPage() {
        return this.addToCartOK;
    }
    getPhoneCategoryPage() {
        return this.phoneCategory;
    }
    getMonitorCategoryPage() {
        return this.monitorCategory;
    }
}
module.exports = { PoManager };