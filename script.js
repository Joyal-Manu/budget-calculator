function login()
{
    const username=document.getElementById('username').value;
    const password=document.getElementById('password').value;
    
     if(!(localStorage.getItem(email)))
    {
        alert("Please Register Firstly")
    }
    if(!username || !password)
    {
        alert("Please Enter All The Fields");
        return ;
    }
    
}
