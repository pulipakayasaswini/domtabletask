async function getData() {
    try{
        let res = await fetch("http://localhost:3000/data");
        if(!res.ok){
            throw new Error("data not found");
        }
        let data = await res.json();
        printData(data);
    }catch(err){
        console.log("Data Failed to feathch");
    }
}
function printData(data){
    let table=document.createElement("table");
    let thead=document.createElement("thead");
    let trow=document.createElement("tr");
    let headeings=["id","title","price","description","category","image"];
    headeings.forEach((el)=>{
        let th=document.createElement("th");
        th.innerText=el;
        trow.append(th);
    })
    let tdoody=document.createElement("tbody");
    data.forEach((obj)=>{
        let trow=document.createElement("tr");
        for(let key in obj){
            let td=document.createElement("td");
            if(key!=="rating"){
                if(key==="image"){
                    let img=document.createElement("img");
                    img.src=obj[key];
                    
                    td.append(img);
                    trow.append(td);
                }
                else{
                    td.innerText=obj[key];
                    trow.append(td);
                }
            }
        }
        tdoody.append(trow);
    })
    thead.appendChild(trow);
    table.append(thead,tdoody);
    document.body.appendChild(table);
}
getData()