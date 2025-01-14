
# 2. Obxectos nos formularios 

## Tipos de nodos
A especificación do DOM define 12 tipos de nodos dos cales 5 son os máis empregados:

- **Document:** é o nodo raíz do que derivan todos os demais nodos da árbore.
- **Element:** representa cada unha das etiquetas XHTML. É o único que pode conter atributos e do que poden derivar outros nodos.
- **Attr:** representa cada atributo das etiquetas XHTML polo que haberá un nodo por cada par atributo-valor.
- **Text:** é o nodo que contén o texto incluído na etiqueta XHTML correspondente.
- **Comment:** representa os comentarios incluídos na páxina XHTML.
- Outros: `CdataSection`, `DocumentFragment`, `DocumentType`, `EntityReference`, `Entity`, `Notation`, e `ProcessingInstruction`.

---

## Input

### Tipos de input:
- **text**
- **password**
- **hidden**

### Elementos: 
**textarea**

Podemos acceder a eles en JS de múltiples maneiras, pero a máis cómoda é por **ID**. Aínda así, recoméndase empregar o **mesmo name e id**.

**_Recorda:_**
> Cando se envía un formulario, envíase o valor asociado ao campo `name`.

Podemos acceder a estes campos a través de **value**.

**_OLLO!!!_**
> O contido de **value** sempre é unha cadea de texto, aínda que indiquemos que o input é `number`.

### Documentación complementaria:
- [Métodos e propiedades](https://www.w3schools.com/jsref/dom_obj_all.asp)
- [Ampliación de contidos sobre input](https://www.htmlquick.com/es/reference/tags/input.html)
- [MDN: Etiqueta input](https://developer.mozilla.org/es/docs/Web/HTML/Elemento/input)
- [Propiedades](https://developer.mozilla.org/es/docs/Web/API/HTMLInputElement#properties)

### Propiedades do obxecto INPUT tipo texto
| Propiedade       | Descrición                                                                    | W3C |
|------------------|------------------------------------------------------------------------------|-----|
| `defaultValue`   | Axusta ou devolve o valor por defecto dun campo de texto.                    | Sí  |
| `form`           | Devolve a referencia ao formulario que contén ese campo de texto.            | Sí  |
| `maxLength`      | Devolve ou axusta a lonxitude máxima de caracteres permitidos no campo.       | Sí  |
| `name`           | Axusta ou devolve o valor do atributo `name` do campo.                       | Sí  |
| `readOnly`       | Axusta ou devolve se un campo é só de lectura ou non.                        | Sí  |
| `size`           | Axusta ou devolve o ancho dun campo de texto (en caracteres).                | Sí  |
| `type`           | Devolve o tipo dun campo de texto.                                           | Sí  |
| `value`          | Axusta ou devolve o contido do atributo `value` dun campo de texto.          | Sí  |

---

## Checkbox
**Exemplo:**
```html
<label for="cantidad">Se desexa recibir 20 Kg marque esta opción: </label>
<input type="checkbox" id="cantidad" name="cantidad" value="20 Kg">
```

### Propiedades do obxecto INPUT tipo checkbox
| Propiedade        | Descrición                                                                  | W3C |
|-------------------|----------------------------------------------------------------------------|-----|
| `checked`         | Axusta ou devolve o estado `checked` dun checkbox.                         | Sí  |
| `defaultChecked`  | Devolve o valor por defecto do atributo `checked`.                         | Sí  |
| `form`            | Devolve a referencia ao formulario que contén ese campo checkbox.          | Sí  |
| `name`            | Axusta ou devolve o valor do atributo `name` do checkbox.                  | Sí  |
| `type`            | Indica o tipo de elemento de formulario (`checkbox`).                      | Sí  |
| `value`           | Axusta ou devolve o valor do atributo `value` dun checkbox.                | Sí  |

---

## Radio
**Exemplo:**
```javascript
// Número de botóns radio que conforman o grupo
objetoFormulario.nombregrupo.length;

// Accedemos á propiedade checked do primeiro botón do grupo
objetoFormulario.nombregrupo[0].checked;     
```

### Principais propiedades
| Propiedade  | Descrición |
|-------------|------------|
| `name`      | Nome que identifica un checkbox ou un grupo de radio buttons. |
| `value`     | Valor asociado a cada checkbox ou radio. |
| `disabled`  | Bloquea o checkbox ou radio. Non se envía no formulario. |
| `checked`   | Marca ou comproba se está marcado un checkbox ou un radio. |
| `length`    | Cantidade de radio buttons nun grupo con mesmo `name`. |
| `index`     | Array que contén todos os radio buttons cun mesmo nome. |

---

## Obxecto Select
O obxecto `select` é un array de opcións (`option`) que mostra un menú despregable.

### Exemplo:
```javascript
// Índice da opción seleccionada
document.getElementById("objetoSelect").selectedIndex;

// Texto e valor da opción seleccionada
document.getElementById("objetoSelect").options[n].text;
document.getElementById("objetoSelect").options[n].value;
```

---

## HTML5: Novos tipos e atributos
### Tipos:
- `email`, `search`, `url`, `tel`, `number`, `range`, `date`, `week`, `month`, `time`, `datetime`, `datetime-local`, `color`.

### Atributos:
- `placeholder`, `required`, `multiple`, `pattern`, `form`.