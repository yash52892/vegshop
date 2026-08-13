async function handleFormSubmit(event) {
    event.preventDefault();

    const obj = {
        name: event.target.name.value,
        price: event.target.price.value,
        quantity: event.target.quantity.value
    };

    try {
        await axios.post(
            "https://crudcrud.com/api/d053d6bf9a4b42ae9739eca6d847b01c/app",
            obj
        );

        fetchData();
    } catch (error) {
        console.log(error);
    }
}

document.addEventListener('DOMContentLoaded', fetchData);

async function fetchData() {
    try {
        const res = await axios.get(
            "https://crudcrud.com/api/d053d6bf9a4b42ae9739eca6d847b01c/app"
        );

        const ul = document.querySelector('ul');
        ul.innerHTML = '';

        res.data.forEach((vegDetails) => {
            const li = document.createElement('li');

            li.appendChild(
                document.createTextNode(
                    `${vegDetails.name} -${'\u00a0'}Rs.${vegDetails.price} -${'\u00a0'}${vegDetails.quantity} KG`
                )
            );
		
		const buy=document.createElement('button');
		buy.textContent='Buy';
		li.appendChild(buy);
		ul.appendChild(li);
		const text=document.createElement('input');
		text.type='number';
		text.id=buy;
		let buyQ=document.getElementById("buy");
		
		buy.addEventListener('click',async function(){
		await axios.patch(`https://crudcrud.com/api/d053d6bf9a4b42ae9739eca6d847b01c/app/${vegDetails._id}`,{
		quantity:(vegDetails.quantity-buyQ.value)});
		});
            const del = document.createElement('button');
            del.textContent = 'Delete';

            li.appendChild(del);
            ul.appendChild(li);

            del.addEventListener('click', async function () {
                await axios.delete(
                    `https://crudcrud.com/api/d053d6bf9a4b42ae9739eca6d847b01c/app/${vegDetails._id}`
                );

                li.remove();
            });
        });
    } catch (error) {
        console.log(error);
    }
}

module.exports = handleFormSubmit;