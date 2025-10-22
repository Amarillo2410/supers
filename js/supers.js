//ejercicio 1//
console.log("JS cargado");

const superMap = new Map ()
superMap.set(1,{id:1,nombre: "robin", universo: "DC", poder: "agilidad,combate cuerpo a cuerpo",fuerza:"60"});
superMap.set(2,{id:2,nombre: "starfire", universo: "DC", poder:"super fuerza,vuelo",fuerza:"85"});
superMap.set(3,{id:3,nombre: "Iroman", universo:"Marvel", poder:"Genio, millonario, playboy, filántropo",fuerza:"80"});
superMap.set(4,{id:4,nombre: "capitan Amarica", universo:"Marvel", poder: "Puedo hacer esto todo el día(resistencia y fuerza sobrehumana)",fuerza:"90"});
superMap.set(5,{id:5,nombre: "Thor", universo:"Marvel",poder:"control del trueno y manejo del mjolnir",fuerza:"100"});
superMap.set(6,{id:6,nombre: "cyborg", universo:"DC",poder:"mitad hombre mitad humano",fuerza:"95"});

//ejercicio 2//
const buscarSuperMsuperheroePorID = (id) =>{
    console.log(superMap.get(id));
    console.log(typeof id);
}

for (const [key, value] of superMap) {
    console.log(buscarSuperMsuperheroePorID(key));
}
