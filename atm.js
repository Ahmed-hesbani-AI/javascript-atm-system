let accountNumber = "00234567";
let PinCode = "12345";

let user_Name  = "Ahmed"
let account_Number  = prompt("Enter Account Number : ");
let pin_Code  = prompt("Enter Pin Code : ");
let address  = "Jamshoro";
let Balance  = 123456;
let Currency  = "$";

let menu = "";


let attempt = 1;

while(attempt <= 2){
    if(accountNumber == account_Number && PinCode == pin_Code){
        menu = prompt("Select Menu, Withdraw, Deposit, Balance Inquire");
        break;
    }else{
        alert("Invalid Cradentials, Try Again");
        account_Number = prompt("Enter Account Number ; ")
        pin_Code = prompt("Enter Pin Code");
    }

    attempt++;
};

if(menu == "withdraw"){
    let confirmation = Number(prompt("Enter Amount You want to withdraw.."));
    Balance = Balance-confirmation;
    document.write(`
        <style>
            body{
                margin:0;
                padding:30px;
                background:#f5f5f5;
                font-family:Arial, sans-serif;
            }

            .receipt{
                width:500px;
                margin:auto;
                background:#fff;
                border:2px solid #000;
                border-radius:16px;
                padding:20px;
                box-shadow:0 0 15px rgba(0,0,0,0.3);
            }

            h2{
                text-align:center;
                margin-bottom:20px;
            }

            table{
                width:100%;
                border-collapse:collapse;
            }

            td{
                border:1px solid #000;
                padding:12px;
            }

            td:first-child{
                width:45%;
                font-weight:bold;
                background:#f2f2f2;
            }

            .footer{
                text-align:center;
                margin-top:20px;
                font-weight:bold;
            }

        </style>

        <div class="receipt">

        <h2>Withdrawal Receipt</h2>

        <table>

        <tr>
            <td>Account Holder</td>
            <td>${user_Name}</td>
        </tr>

        <tr>
            <td>Account Number</td>
            <td>${accountNumber}</td>
        </tr>

        <tr>
            <td>Address</td>
            <td>${address}</td>
        </tr>

        <tr>
            <td>Transaction Type</td>
            <td>Withdrawal</td>
        </tr>

        <tr>
            <td>Withdrawal Amount</td>
            <td>${Currency}${confirmation}</td>
        </tr>

        <tr>
            <td>Current Balance</td>
            <td>${Currency}${Balance}</td>
        </tr>

        <tr>
            <td>Status</td>
            <td>Successful</td>
        </tr>

        </table>

        <div class="footer">
            Thank You For Banking With Us
        </div>

        </div>
`);
   

}else if (menu == "deposit"){
    let depositAmount  = Number(prompt("Enter The Deposit Amount..."));

    Balance = Balance+depositAmount;

    document.write(`
        <style>
            body{
                margin:0;
                padding:30px;
                background:#f5f5f5;
                font-family:Arial, sans-serif;
            }

            .receipt{
                width:500px;
                margin:auto;
                background:#fff;
                border:2px solid #000;
                border-radius:8px;
                padding:20px;
                box-shadow:0 0 15px rgba(0,0,0,.3);
            }

            h2{
                text-align:center;
                margin-bottom:20px;
            }

            table{
                width:100%;
                border-collapse:collapse;
            }

            td{
                border:1px solid #000;
                padding:12px;
            }

            td:first-child{
                width:45%;
                font-weight:bold;
                background:#f2f2f2;
            }

            .footer{
                text-align:center;
                margin-top:20px;
                font-weight:bold;
            }
        </style>

        <div class="receipt">

        <h2>Deposit Receipt</h2>

        <table>

        <tr>
            <td>Account Holder</td>
            <td>${user_Name}</td>
        </tr>

        <tr>
            <td>Account Number</td>
            <td>${accountNumber}</td>
        </tr>

        <tr>
            <td>Address</td>
            <td>${address}</td>
        </tr>

        <tr>
            <td>Transaction Type</td>
            <td>Deposit</td>
        </tr>

        <tr>
            <td>Deposit Amount</td>
            <td>${Currency}${depositAmount}</td>
        </tr>

        <tr>
            <td>Current Balance</td>
            <td>${Currency}${Balance}</td>
        </tr>

        <tr>
            <td>Status</td>
            <td>Successful</td>
        </tr>

        </table>

        <div class="footer">
            Thank You For Banking With Us
        </div>

        </div>
    `);


}else if (menu == "balance inquire"){
    document.write(`
        <style>
            body{
                margin:0;
                padding:30px;
                background:#f5f5f5;
                font-family:Arial, sans-serif;
            }

            .receipt{
                width:500px;
                margin:auto;
                background:#fff;
                border:2px solid #000;
                border-radius:8px;
                padding:20px;
                box-shadow:0 0 15px rgba(0,0,0,.3);
            }

            h2{
                text-align:center;
                margin-bottom:20px;
            }

            table{
                width:100%;
                border-collapse:collapse;
            }

            td{
                border:1px solid #000;
                padding:12px;
            }

            td:first-child{
                width:45%;
                font-weight:bold;
                background:#f2f2f2;
            }

            .footer{
                text-align:center;
                margin-top:20px;
                font-weight:bold;
            }
        </style>

        <div class="receipt">

        <h2>Balance Inquiry Receipt</h2>

        <table>

        <tr>
            <td>Account Holder</td>
            <td>${user_Name}</td>
        </tr>

        <tr>
            <td>Account Number</td>
            <td>${accountNumber}</td>
        </tr>

        <tr>
            <td>Address</td>
            <td>${address}</td>
        </tr>

        <tr>
            <td>Transaction Type</td>
            <td>Balance Inquiry</td>
        </tr>

        <tr>
            <td>Available Balance</td>
            <td>${Currency}${Balance}</td>
        </tr>

        <tr>
            <td>Status</td>
            <td>Successful</td>
        </tr>

        </table>

        <div class="footer">
            Thank You For Banking With Us
        </div>

        </div>
    `);

}else {
    alert("Invalid Choice, Try Again..");
}


if(attempt >= 3){
    alert("You Hit login limit, try again after few hours");
};

