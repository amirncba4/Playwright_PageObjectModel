exports.loginPage = class loginPage{
    constructor (page){

    this.page = page
    this.username_textbox = page.getByRole('textbox', { name: 'Username' })
    this.password_textbox = page.getByRole('textbox', { name: 'Password' })
    this.login_button = page.getByRole('button', { name: ' Login' })

    }

    async gotoLoginPage () {
        await this.page.goto('https://the-internet.herokuapp.com/login');

    }




    async login (Username, password){
    await this.username_textbox.fill (Username)
    await this.password_textbox.fill (password)
    await this.login_button.click()

    }

   

}