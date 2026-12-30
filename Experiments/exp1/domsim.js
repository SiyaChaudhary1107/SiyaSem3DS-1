const {EventEmitter} = require('events');

class Button extends EventEmitter {}
const but = new Button();

but.on('click', () => console.log('Button Clicked!'));
but.on('mouseover', () => console.log('Mouse is over the button.'));

but.emit('click');
but.emit('mouseover');
