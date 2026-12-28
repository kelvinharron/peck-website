export const guides = [
	{
		slug: 'log-meals-by-text',
		label: 'Log meals by typing',
		title: 'Log Meals by Typing | Peck Calorie Tracker for iPhone',
		description:
			'Type what you ate and check Peck’s calorie and macro estimates before saving. See how to correct portions and log the same breakfast again.',
		heading: 'Log meals by typing',
		accent: 'what you ate.',
		intro: '“Two eggs on toast with butter.” That’s enough for Peck to estimate the calories, protein, carbs and fat in your breakfast.',
		shot: 'card',
		alt: 'Peck’s breakfast estimate lists two eggs, two slices of toast and a little butter, with options to change or log it.',
		example: 'One slice or two?',
		steps: [
			[
				'Describe breakfast',
				'Open your diary and type the meal in your own words. Include amounts if you know them. Peck asks for permission before sending your description to Google Gemini for an estimate.',
			],
			[
				'Check the portions',
				'In this example, Peck counted two slices of toast. If you only had one, tap Change and correct the portion. Check the butter too. It’s easy to miss the little extras.',
			],
			[
				'Save it to your diary',
				'Check the meal and time, then tap Log it. Your totals update as you go. If you have the same breakfast tomorrow, you can log it again from your diary.',
			],
		],
		question: 'How many meals can I type for free?',
		answer: 'You get one free AI suggestion each day. Use it for a typed meal estimate or extra nutrition details for a food. Manual entries, food search and barcode scans are free. Peck Plus adds unlimited AI suggestions and photo estimates.',
	},
	{
		slug: 'food-diary-with-feedback',
		label: 'Daily food diary feedback',
		title: 'Food Diary with Daily Feedback & Weekly Insights | Peck',
		description:
			'See how Peck turns meals into short notes and an evening summary. Compare weeks with Peck Plus and follow up on a suggestion from last week.',
		heading: 'A food diary with',
		accent: 'daily feedback.',
		intro: 'At the end of the day, a calorie total only tells you so much. Peck picks out a detail from your meals and puts it into words.',
		shot: 'evening',
		alt: 'Peck’s evening summary highlights four meals, protein close to target and dinner as the biggest meal.',
		example: 'What stood out today?',
		steps: [
			[
				'Start with a short note',
				'Log your meals as usual. By lunchtime, Peck might notice that you’ve already had more protein than you usually do by then. The note sits beside your meals.',
			],
			[
				'Look back this evening',
				'In this example, dinner was the biggest of four meals and protein finished close to target. You can see the totals underneath and scroll back through the meals that got you there.',
			],
			[
				'Compare two weeks with Plus',
				'Did changing breakfast make a difference? With enough entries, your weekly review can compare breakfast protein across weeks. If you opt in to personalised feedback, Peck can revisit last week’s suggestion and see what changed.',
			],
		],
		question: 'Can I get feedback for free?',
		answer: 'You can read one full note a day for free and see your evening wrap-up. Peck Plus unlocks all notes and the full weekly review. Personalising a review with Google Gemini requires separate permission.',
	},
	{
		slug: 'free-barcode-scanner',
		label: 'Free barcode scanner',
		title: 'Free Food Barcode Scanner for Calories & Macros | Peck',
		description:
			'Scan packaged food on iPhone without a subscription or account. Check the serving size, log calories and macros, and see what to do if a barcode is missing.',
		heading: 'Scan food barcodes',
		accent: 'for free.',
		intro: 'Open Peck on your iPhone, tap the plus button and choose Scan a barcode. You can log packaged food without an account or a subscription.',
		shot: 'plusMenu',
		alt: 'The add menu in Peck with Scan a barcode between Search foods and Snap a photo.',
		example: 'How much did you eat?',
		steps: [
			[
				'Find the barcode',
				'Allow camera access and point your iPhone at the barcode on the packet. Peck looks up the product in Open Food Facts. Check that the name and nutrition values match the label.',
			],
			[
				'Check the serving size',
				'Say a pot of yoghurt weighs 150 g and the label gives values per 100 g. If you ate the whole pot, enter 150 g. If you shared it equally, enter 75 g.',
			],
			[
				'Save your portion',
				'Check the calories and macros for the amount you ate, then save it to your diary. Add a favourite if it’s something you buy often. Scanning a barcode is free. Estimating a meal from a photo requires Peck Plus.',
			],
		],
		question: 'What if the barcode isn’t recognised?',
		answer: 'Try searching for the brand and product name. If there’s no match, enter the food manually using the nutrition label. Both options are free.',
	},
];
