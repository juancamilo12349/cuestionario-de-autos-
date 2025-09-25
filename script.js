document.getElementById('finalizar').addEventListener('click', () => {
    const allButtons = document.querySelectorAll('.options button');
  
    allButtons.forEach(button => {
      const isCorrect = button.getAttribute('data-correct') === 'true';
      
      // Desactivar todos los botones
      button.disabled = true;
  
      if (isCorrect) {
        button.classList.add('correct');
      } else {
        button.classList.add('incorrect');
      }
    });
  });
  // Variable para guardar las respuestas seleccionadas, una por pregunta
const selectedAnswers = new Map();

// Añadimos evento a todos los botones de opciones para seleccionar
document.querySelectorAll('.options button').forEach(button => {
  button.addEventListener('click', () => {
    const optionsDiv = button.parentElement; // div.options
    const buttons = optionsDiv.querySelectorAll('button');

    // Quitamos clase 'selected' de todos los botones de esa pregunta
    buttons.forEach(btn => btn.classList.remove('selected'));

    // Añadimos clase 'selected' al botón que se clickeó
    button.classList.add('selected');

    // Guardamos la respuesta seleccionada (podemos usar el div .question como clave)
    const questionDiv = optionsDiv.parentElement;
    selectedAnswers.set(questionDiv, button);
  });
});

document.getElementById('finalizar').addEventListener('click', () => {
  // Deshabilitamos todos los botones para que no se puedan cambiar respuestas
  document.querySelectorAll('.options button').forEach(button => button.disabled = true);

  let correctCount = 0;
  let totalQuestions = document.querySelectorAll('.question').length;

  selectedAnswers.forEach((button, questionDiv) => {
    const isCorrect = button.getAttribute('data-correct') === 'true';

    // Si es correcto, contamos y ponemos color verde, si no rojo
    if (isCorrect) {
      button.classList.add('correct');
      correctCount++;
    } else {
      button.classList.add('incorrect');
    }
  });

  // Mostrar resultado si quieres
  alert(`Respondiste correctamente ${correctCount} de ${totalQuestions} preguntas.`);
});