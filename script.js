// add the addGGName array
let arrGGName =[];

// add the addGGName function
function addGGName()
{  
    // add the var for the name of gg
    let txtGGName = document.getElementById("txtGGName");

    // check to see if name was entered
    if (txtGGName.value.trim())
    {
        arrGGName.push(txtGGName.value.trim());

        // call the dispaynames to show array
        DisplayNames();
    }
}

function DisplayNames()
{
    arrGGName.sort();

    // add names to the div
    let divName = document.getElementById("divName");

    // take names from array and turn that into string
    divName.innerHTML = arrGGName.join("<BR>");
}

function clearGGName()
{
    // clear the array
    arrGGName = []

    // call dispaynames function 
    DisplayNames();
}