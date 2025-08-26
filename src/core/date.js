import moment from "moment";

export function getTodayDate(date) {
  return moment(date).format("YYYY/MM/DD HH:mm:ss");
};