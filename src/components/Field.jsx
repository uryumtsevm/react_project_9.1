import { useSelector, useDispatch } from "react-redux";
import styles from "./Field.module.css";
import { SET_FIELD } from "../reducer";

function Field() {
	const dispatch = useDispatch();

	const field = useSelector((state) => state.field);
	const isGameEnded = useSelector((state) => state.isGameEnded);

	const onCellClick = (index) => {
		dispatch({ type: SET_FIELD, payload: index });
	};

	return (
		<div className={styles.field}>
			{field.map((cell, index) => (
				<div
					key={index}
					className={styles.cell}
					onClick={() => !isGameEnded && onCellClick(index)}
				>
					{cell}
				</div>
			))}
		</div>
	);
}

export default Field;
