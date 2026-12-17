
import {consts} from "../consts.js"

export function isExpired(created: number) {
	const since = Date.now() - created
	return since > consts.expiry_time
}

