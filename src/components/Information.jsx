import { useSelector, useDispatch } from "react-redux";
import styles from "./Information.module.css";
import { RESTART_GAME } from "../reducer";

function Information() {
	const dispatch = useDispatch();

	const currentPlayer = useSelector((state) => state.currentPlayer);
	const isGameEnded = useSelector((state) => state.isGameEnded);
	const isDraw = useSelector((state) => state.isDraw);
	const winner = useSelector((state) => state.winner);

	let status;
	if (isDraw) {
		status = "Ничья";
	} else if (isGameEnded) {
		status = `Победа: ${winner}`;
	} else {
		status = `Ходит: ${currentPlayer}`;
	}

	const handleReset = () => {
		dispatch({ type: RESTART_GAME });
	};

	return (
		<div className={styles.information}>
			<p>{status}</p>
			<button onClick={handleReset}>Начать заново</button>
		</div>
	);
}

export default Information;
