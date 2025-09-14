/********************************************************************************
*  WEB700 – Assignment 1
* 
*  I declare that this assignment is my own work in accordance with Seneca's
*  Academic Integrity Policy:
* 
*  https://www.senecapolytechnic.ca/about/policies/academic-integrity-policy.html
* 
*  Name: ______________________    Student ID: ______________    Date: ______________
*
********************************************************************************/


/*Defining Arrays firstly*/

const serverMethods = ["GET","GET","GET","POST","GET","POST"]
const serverRoutes =  ["/","/store","/store-admin","/register","/developer","/login"]
const serverResponses = ["Home",
                         "Main Storefront",
                        "Manage Products",
                        "Registered new user",
                        "Developed by Paras:paras&@myseneca.ca",
                        "User logged in"]
                    


/*Defining Process Request Function*/

function processRequest(method,route) {
    for(let i= 0; i < serverMethods.length;i++ ) {
        if (serverMethods[i] == method && serverRoutes[i] == route){
            return  `200 : ${serverResponses[i]}`;
        }
    }
    return `404: Unable to process ${method} request for ${route}`;
}



/*: Manually Testing the "processRequest" Function*/
console.log(processRequest("GET","/")) /*200:HOME*/
console.log(processRequest("GET","/store")) /*200 : Main Storefront*/
console.log(processRequest("GET","/store-admin")) /*200 : Manage Products */
console.log(processRequest("POST","/register")) /*200 : Registered New User */
console.log(processRequest("GET","/developer")) /*200 : Developed by Paras:paras&@myseneca.ca*/
console.log(processRequest("POST","/login")) /* 200 : User logged in */



/*Automating the Tests by creating a "testRequests" Function */
function getRandomInt(max) {
  return Math.floor(Math.random() * max);
} /*Getting the random integer by using this function
   i.e. getRandomInt(5) =  could give 1,2,3,4, or 5 */


function testRequests () {
    const testMethods = ["GET","POST"]
    const testRoutes = ["/","/store","/store-admin","/register","/developer","/login","notFound1","notFound2"]
    function randomRequest(){
        const randMethod = testMethods[getRandomInt(testMethods.length)]
        const randRoutes = testRoutes[getRandomInt(testRoutes.length)]
        console.log(processRequest(randMethod,randRoutes))
    }
    setInterval(randomRequest,1000)
}
testRequests()