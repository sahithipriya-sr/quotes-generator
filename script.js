async function add()
{
    let q=document.getElementById("quote");
    let a=document.getElementById("author");
    let btn = document.querySelector("button");


    btn.disabled = true;
    q.textContent="Loading...";
    a.textContent="";
    try{
        let response=await fetch("https://dummyjson.com/quotes/random");
            if(!response.ok)
            {
                throw new Error("API ERROR");
            }

            let data=await response.json();

            q.textContent=data.quote;
            a.textContent=data.author;
         
         
            q.classList.remove("mine");
            void q.offsetWidth;
            q.classList.add("mine");


       }
    catch(error)
    {
console.log(error);
    }
    finally {
        btn.disabled = false;
    }
}