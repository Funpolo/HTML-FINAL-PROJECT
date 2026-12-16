// Gonna be honest not sure how this code works much but I will try to explain it
// Making the header?? I think
// so everything below is a SINGLE variable 
// what we are doing is with the '' things we write the actual html as a litrial, and then we take that and store it in the const
//that does mean we gotta put ACTUAL HTML in it (why the hell is it like this?)
const headerHTML =
    
    '<section class="logo">' +
        '<a href="index.html">Photo-Pac</a>' +
        '<p>The Camera You Mail Back! Since 1948</p>' +
    '</section>' +

    '<button id="menuButton" type="button">Menu</button>' +
    '<nav>' +
        '<ul id="navList">' +
            '<li><a href="index.html">Home</a></li>' +
            '<li><a href="about.html">About Us</a></li>' +
            '<li><a href="shop.html">Shop</a></li>' +
            '<li><a href="contact.html">Contact</a></li>' +
        '</ul>' +
    '</nav>';


// same idea as the header, the footer HTML is saved in a variable
const footerHTML =
    '<p>Photo-Pac Camera Co.</p>' +
    '<p>' +
        '<a href="index.html">Home</a> | ' +
        '<a href="about.html">About Us</a> | ' +
        '<a href="shop.html">Shop</a> | ' +
        '<a href="contact.html">Contact</a>' +
    '</p>' +
    '<p>&copy; ' + '2026'  + ' Photo-Pac. Aim - Snap - Mail!</p>' +
    '<p class="small">Old photos and ads from 1948-1951 newspapers, Mechanix Illustrated and US Patent 2,548,924 (found on Flashback Dallas).</p>';

// so once we are done getting up the consts, we need to put them in the webstie 
// because I gave the elemtns an ID I will use that to find where they are in the pages and insert the consts 
// and because the consts are HTML they will run normally
document.getElementById("header").innerHTML = headerHTML;
document.getElementById("footer").innerHTML = footerHTML;


