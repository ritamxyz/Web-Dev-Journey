//a blogging platform needs to convert article titles into clean URL-friendly text.

let title = prompt("Enter Your Blog Title:");
let orgTitle = title;
title=title.trim().toLowerCase();
while(title.includes(' ') == true){
    title = title.replace(" ", "-");
}
alert(`Original Title: ${orgTitle}\nGenerated Slug: ${title}\nTotal Characters: ${title.length}`);