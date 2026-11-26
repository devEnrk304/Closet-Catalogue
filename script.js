var Products = [
    {name: "Blusa Blanca", cat: "Blusas", price: "$3000", sizes: "S", img: "pictures/Blusa_Blanca_A.L.C_talla_S.jpg"},
    {name: "Pullover Diseño Cuadros", cat: "Pullover", price: "$2800", sizes: "S", img: "pictures/Pullover-Cuadros.jpg"},
    {name: "Pullover Led Zeppelin", cat: "Pullover", price: "$2800", sizes: "S", img: "pictures/Pullover-Led-Zeppelin.jpg"},
    {name: "Pullover Pantera", cat: "Pullover", price: "$2800", sizes: "S", img: "pictures/Pullover-Pantera.jpg"},
    {name: "Pullover Slayer", cat: "Pullover", price: "$2800", sizes: "S", img: "pictures/Pullover-Slayer.jpg"},
    {name: "Pullover Super Mario", cat: "Pullover", price: "$2800", sizes: "S", img: "pictures/Pullover-Super-Mario.jpg"},
    {name: "Pullover The Goonies", cat: "Pullover", price: "$2800", sizes: "S", img: "pictures/Pullover-The-Goonies.jpg"},
    {name: "Pullover The Roses", cat: "Pullover", price: "$2800", sizes: "S", img: "pictures/Pullover-The-Roses.jpg"},
    {name: "Blusa Negra", cat: "Blusas", price: "$2200", sizes: "S", img: "pictures/Blusa-Negra-1.jpg"},
    {name: "Blusa Negra", cat: "Blusas", price: "$2200", sizes: "S", img: "pictures/Blusa-Negra-2.jpg"},
    {name: "Pantalon", cat: "Pantalones", price: "$9500", sizes: "L32", img: "pictures/Pantalon-(Alexandra).jpg"},
    {name: "Pantalon Mujer Elastizado Negro", cat: "Pantalones", price: "$3000", sizes: "M", img: "pictures/Pantalon-Mujer-Elastizado.jpeg"},
    {name: "Vestido Animal Print Jirafa", cat: "Vestidos", price: "$6600", sizes: "S", img: "pictures/Vestido-AnimalPrint-Jirafa.jpg"},
    {name: "Blusa Blanca", cat: "Blusas", price: "$1800", sizes: "M", img: "pictures/Blusa-Mujer-Blanca.jpeg"},
];

var current = "Todo";

//Categorias unicas con "Todo" al principio
var cats = ["Todo"].concat(
    Products.map(function(p) {return p.cat; }).filter(function(c, i,a ){
        return a.indexOf(c) === i;
    })
);

function render(){
    //Botones de Filtro
    var f = document.getElementById("filters");
    f.innerHTML = "";
    cats.forEach(function(c){
        var b = document.createElement("button");
        b.textContent = c;
        b.setAttribute("aria-pressed", c === current);
        b.onclick = function(){
            current = c; 
            render();
        };
        f.appendChild(b);
    });

    //Tarjetas de Productos
    var g = document.getElementById("grid");
    g.innerHTML = "";
    Products.filter(function(p){
        return current==="Todo" || p.cat===current;
    }).forEach(function(p){
        var d = document.createElement("article");
        d.className = "item";
        d.innerHTML = 
            '<img class="pic" src="' + p.img + '"alt="' + p.name +'"loading="lazy">' +
            '<div class="info">' +
            '<h2>'+p.name +'</h2>' + 
            '<p class="sizes">Tallas: ' + p.sizes + '</p>' +
            '<p class="price">' + p.price +'</p>' + 
            '</div>';
        g.appendChild(d);
    });
}
render();