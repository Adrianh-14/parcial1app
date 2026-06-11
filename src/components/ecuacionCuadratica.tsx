interface EcuacionProps { }

const EcuacionCuadratica : React.FC<EcuacionProps> = () => {

const handleClick = () => {
alert("Boton presionado");
const inputs = document.querySelectorAll('input');
const a = parseFloat((inputs[0] as HTMLInputElement)?.value || '0');
const b = parseFloat((inputs[1] as HTMLInputElement)?.value || '0');
const c = parseFloat((inputs[2] as HTMLInputElement)?.value || '0');

const discriminante = Math.pow(b, 2) - (4 * a * c);
if (discriminante < 0) 
    {
        alert("La ecuacion no tiene soluciones reales");
    }
    else {
        const x1 = (-b + Math.sqrt(discriminante)) / (2 * a);
        const x2 = (-b - Math.sqrt(discriminante)) / (2 * a);
        alert("Las soluciones son: " + x1 + " y " + x2);
    }
};

return (

<div className = "PresentacionContainer">
    <h2>Ingrese los coeficientes</h2>
<input type = "number" placeholder ="Coeficiente a"/>
<input type = "number" placeholder ="Coeficiente b"/>
<input type = "number" placeholder ="Coeficiente c"/>
<button id = "IdButton" onClick={handleClick}>Calcular</button>

</div>

);


};
export default EcuacionCuadratica;