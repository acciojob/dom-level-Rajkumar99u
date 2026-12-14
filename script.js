//your JS code here. If required.


let element = document.getElementById('level')

let count = 0

while(element !== Null)
	{
		count++
		element = element.parentElement
	}
alert("THe level of the element is: "+(count-1))