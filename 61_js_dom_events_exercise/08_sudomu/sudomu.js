document.addEventListener('DOMContentLoaded', solve);

function solve() {
    function loadBoard(size, board) {
        function createInput(s) {
            const input = document.createElement("input");
            input.type = "number";
            input.step = "1";
            input.min = "1";
            input.max = s;
            input.required = true;
            return input;
        }

        for (let i = 0; i < size; i++) {
            const tr = document.createElement('tr');
            for (let j = 0; j < size; j++) {
                const td = document.createElement('td');
                td.appendChild(createInput(size));
                tr.appendChild(td);
            }
            board.appendChild(tr);
        }
    }


    function clearBoard(board) {
        while (board.firstChild) {
            board.removeChild(board.firstChild);
        }
    }


    function checkBoard(board) {
        const size = board.rows.length;

        for (let i = 0; i < size; i++) {
            const rowSet = new Set();
            const colSet = new Set();

            for (let j = 0; j < size; j++) {
                rowSet.add(board.rows[i].cells[j].querySelector('input').value);
                colSet.add(board.rows[j].cells[i].querySelector('input').value);
            }

            if (rowSet.size !== size || colSet.size !== size) {
                return false;
            }
        }
        return true;
    }


    const boardSize = document.getElementById('size');
    const table = document.querySelector('table');
    const board = table.querySelector('tbody');
    const solutionCheckForm = document.getElementById('solutionCheck');
    const check = document.getElementById('check');


    boardSize.addEventListener('change', (e) => {
        clearBoard(board);
        loadBoard(Number(boardSize.value), board);
    });

    solutionCheckForm.addEventListener('reset', (e) => {
        table.style.removeProperty("border");
        check.textContent = '';
    });

    solutionCheckForm.addEventListener('submit', (e) => {
        e.preventDefault();
        if (checkBoard(board)) {
            table.style.border = '2px solid green';
            check.textContent = 'Success!';
        } else {
            table.style.border = '2px solid red';
            check.textContent = 'Keep trying...';
        }
    });
}