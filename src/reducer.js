export const SET_FIELD = "SET_FIELD";
export const RESTART_GAME = "RESTART_GAME";

const WIN_PATTERNS = [
	[0, 1, 2],
	[3, 4, 5],
	[6, 7, 8],
	[0, 3, 6],
	[1, 4, 7],
	[2, 5, 8],
	[0, 4, 8],
	[2, 4, 6],
];

const initialState = {
	currentPlayer: "X",
	isGameEnded: false,
	isDraw: false,
	field: Array(9).fill(""),
	winner: null,
};

const checkWin = (field) => {
	return WIN_PATTERNS.some((pattern) => {
		const [a, b, c] = pattern;
		return (
			field[a] !== "" && field[a] === field[b] && field[a] === field[c]
		);
	});
};

export const reducer = (state = initialState, action) => {
	const { type, payload } = action;

	switch (type) {
		case SET_FIELD: {
			if (state.isGameEnded || state.field[payload] !== "") {
				return state;
			}

			const updatedField = [...state.field];
			updatedField[payload] = state.currentPlayer;

			const checkWinner = checkWin(updatedField);

			if (checkWinner) {
				return {
					...state,
					field: updatedField,
					isGameEnded: true,
					winner: state.currentPlayer,
				};
			}

			const noEmptyCells = updatedField.every((cell) => cell !== "");
			if (noEmptyCells) {
				return {
					...state,
					field: updatedField,
					isDraw: true,
					isGameEnded: true,
				};
			}

			return {
				...state,
				field: updatedField,
				currentPlayer: state.currentPlayer === "X" ? "0" : "X",
			};
		}

		case RESTART_GAME:
			return initialState;

		default:
			return state;
	}
};
