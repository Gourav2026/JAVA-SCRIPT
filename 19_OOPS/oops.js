const user ={
    username: "gourav",
    logincount: 78,
    signIn: true,
    getUserDetails: function(){
        // console.log("got user details from database");
        console.log(`usernmae: ${this.username}`);

    }

}

console.log(user);
console.log(user.getUserDetails());

