$(document).ready(function()
{
	$('#fecha').countdown('2019/09/30', function(event)
	{
		$(this).html(event.strftime('%D <span>Dias</span> %H <span>Horas</span> %M <span>Minutos</span> %S <span>Segundos</span>'))
	});
});









/* SCrOL*/



window.onscroll =(e)=>
{
	const scroll = window.scrollY;


	const header = document.querySelector('#navegacion-principal');

	if(scroll > 300)
	{
		header.classList.add("bg-success");


	}
	else
	{
		header.classList.remove('bg-success');
	}
}








/* SMOOT*/



document.querySelectorAll('.navbar .nav-link').forEach(enlace =>
{
	enlace.addEventListener('click', (e)=>
	{
		e.preventDefault();



		document.querySelector(enlace.getAttribute('href')).scrollIntoView
		({
				behavior:'smooth',
				block:'start'	
		})
	})
});