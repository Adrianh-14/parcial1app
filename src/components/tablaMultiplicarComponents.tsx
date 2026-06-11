interface TablaMultiplicarProps { }

const TablaMultiplicarComponents : React.FC<TablaMultiplicarProps> = () => {

const handleClick = () => {
const input = document.querySelector('input') as HTMLInputElement;
const numero = parseFloat(input?.value || '0');
if(numero < 0)
{
 alert("Ingrese un numero positivo");
 return;
}
for(let i = 1; i <= 13; i++)
{
const resultado = numero * i;
alert(numero + " x " + i + " = " + resultado);
}
};

return (

<div className = "PresentacionContainer">
    <h2>Ingrese un numero</h2>
<input type = "number" placeholder ="Ingrese un numero"/>
<button id = "IdButton" onClick={handleClick}>Multiplicar</button>

</div>

);


};
export default TablaMultiplicarComponents;