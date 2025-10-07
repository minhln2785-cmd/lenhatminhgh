function addItem() {
          
            var newItem = document.createElement("li");

           
            newItem.textContent = "Item mới";

            
            document.getElementById("myList").appendChild(newItem);
        }