Tedes o seguinte codigo HTML con un formulario que inclue un grupo de radios para escoller un actor. O obxectivo e implementar a funcionalidade en JavaScript para mostrar os datos do actor seleccionado ao premer o boton.


## Requisitos

1. Crear un ficheiro externo chamado **`funcions.js`** onde implementaras o codigo necesario.
2. A funcionalidade debe ser a seguinte:
   - Ao premer o boton "Consultar Mas Datos", debe aparecer unha ventá emerxente (alert) cos datos do actor seleccionado.
   - Os datos deben saír do atributo `value` do radio marcado.
3. Non se pode modificar o codigo HTML proporcionado, agas para enlazar o ficheiro JavaScript.


## Codigo HTML inicial

```html
<!DOCTYPE HTML>
<html>
	<head>
		<meta charset="utf-8">
		<title>DWCC05 - Traballando con obxectos input de tipo radio</title>
	 </head>
	<body>
		<h1>DWCC05 - Traballando con obxectos input de tipo radio</h1>
		<form  name="formulario" action="stooges.php">
			<fieldset>
				<legend>Selecciona tu actor favorito:</legend>
				<label for="actor1">Willis</label>
				<input type="radio" name="actores" id="actor1" value="Walter Bruce Willis - 19 de Marzo de 1955" checked>
				<label for="actor2">Carrey</label>
				<input type="radio" name="actores" id="actor-2" value="James Eugene Jim Carrey - 17 de Enero de 1962">
				<label for="actor3">Tosar</label>
				<input type="radio" name="actores" id="actor-3" value="Luis Tosar - 13 de Octubre de 1971">
				<input type="button" id="consultar" name="consultar" value="Consultar Mas Datos">
			</fieldset>
		</form>
		<script src="funcions.js" type="text/javascript"></script>

	</body>
</html>
```


## Indicacions

1. Implementa unha funcion chamada `mostrarDatos` en **`funcions.js`**.
2. Engade un escoitador de evento `click` ao boton co id `consultar` para chamar a `mostrarDatos`.
3. A funcion debe percorrer o grupo de radios `document.formulario.actores` e mostrar o `value` do radio marcado mediante `alert`.
4. Asegurate de que a funcion funciona correctamente para calquera radio marcado.
