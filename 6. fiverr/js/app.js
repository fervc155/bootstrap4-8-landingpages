
window.onscroll =()=>
{

	let scroll = window.scrollY;


	const headerScroll = document.querySelector('.header-scroll');

	if(scroll>400)
	{
		headerScroll.classList.remove('bg-transparent');
		headerScroll.classList.add('bg-principal');
			
	}
	else
	{
		headerScroll.classList.add('bg-transparent');
		headerScroll.classList.remove('bg-principal');
	}
}