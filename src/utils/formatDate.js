// src/utils/formatDate.js
import dayjs from "dayjs";

export const formatDate = (date) => {
    return dayjs(date).format("YYYY-MM-DD");
};

export const formatFullDate = (date) => {
    return dayjs(date).format("DD MMM YYYY");
};
