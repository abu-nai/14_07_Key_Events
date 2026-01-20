const input = document.querySelector('#username');

// want to pass in the event object because that object contains information regarding the key that was pressed
input.addEventListener('keydown', function(e) {
	console.log('KEY DOWN');
})



const addItemInput = document.querySelector('#addItem');
const itemsUL = document.querySelector('#items');

// We use 'keypress' here because we want to isolate use of the 'return/enter' key to submit an item. Key up and key down will return too many times comparatively.
// Want the event object because it contains information about the key that was pressed!
	// For the enter key, the keyCode is 13 and key string is "Enter"
addItemInput.addEventListener('keypress', function(e) {
	if (e.key === 'Enter'){
		// checks if this.value is falsy and exits loop if so
		if (!this.value) return;

		// here, this refers to the user-inputted value
		// extract the value of this and set to variable
		const newItemText = this.value;

		// create a new li
		const newItem = document.createElement('li');

		// use value to set inner text of new li
		newItem.innerText = newItemText;

		// append newItem li to itemsUL
		itemsUL.appendChild(newItem);

		// clears the input
		this.value = '';
	}
})