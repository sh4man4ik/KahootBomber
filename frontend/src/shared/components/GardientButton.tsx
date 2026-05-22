function GardientButton(props: any) {
	return (
		<>
			<a
				className={`${props.className} relative inline-flex items-center justify-center inline-block p-2 px-3 py-2.5 overflow-hidden font-medium text-indigo-600 rounded-lg shadow-2xl group`}
				onClick={props.onClick}
			>
				<span className="absolute top-0 left-0 w-100 h-30 -mt-10 -ml-3 transition-all duration-700 bg-red-500 rounded-full blur-md ease"></span>
				<span className="absolute inset-0 w-full h-full transition duration-700 group-hover:rotate-180 ease">
					<span className="absolute bottom-0 left-0 w-30 h-24 -ml-7 bg-purple-500 rounded-full blur-md"></span>
					<span className="absolute bottom-0 right-0 w-30 h-24 -mr-7 bg-pink-500 rounded-full blur-md"></span>
				</span>
				<span className="relative text-white">{props.children}</span>
			</a>
		</>
	);
}

export default GardientButton;
