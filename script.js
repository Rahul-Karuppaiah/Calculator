let output=document.getElementById("op");
function display(n)
{

    output.value+=n;
}
function calc()
{
    try{
        output.value=eval(output.value);
    }
    catch(err)
    {
        alert("Invalid");
    }
}
function cle()
{
    output.value = "";
}
function del()
{
    output.value=output.value.slice(0,-1);
}
