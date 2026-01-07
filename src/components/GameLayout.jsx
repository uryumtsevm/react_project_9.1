import Information from "./Information";
import Field from "./Field";
import styles from "./GameLayout.module.css";

function GameLayout() {
	return (
		<div className={styles.game}>
			<Information />
			<Field />
		</div>
	);
}

export default GameLayout;
