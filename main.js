let n = 25

let s = Math.sqrt(n)
let board = []
let tiles = {}
for (let i = 0; i < s; i++) {
    board.push(new Array(s).fill(0))
}

let container = document.querySelector('.container')

container.style.gridTemplateColumns = `repeat(${Math.sqrt(n)}, 1fr)`
container.style.gridTemplateRows = `repeat(${Math.sqrt(n)}, 1fr)`

for (let i = 0; i < n; i++) {
    let box = document.createElement('div')
    box.classList.add(`box`)
    box.id = `box-${i}`
    // box.innerHTML=values[i]
    container.appendChild(box)
}


function createTile(value, row, col) {
    let tile = document.createElement('div')
    tile.classList.add(`tile`, `tile-${value}`)
    tile.innerHTML = value
    tile.dataset.row = row
    tile.dataset.col = col
    tile.style.gridRow = row + 1
    tile.style.gridColumn = col + 1
    container.appendChild(tile)
    tiles[`${row}-${col}`] = tile
    return tile
}
function randomgenerate() {
    empty_board = []
    for (let i = 0; i < s; i++) {
        for (let j = 0; j < s; j++) {
            if (board[i][j] === 0) {
                empty_board.push({ row: i, col: j })
            }
        }

    }
    let randoMIndex = Math.floor(Math.random() * empty_board.length)
    if (empty_board.length === 0) {
        return
    }
    cel = empty_board[randoMIndex]
    board[cel.row][cel.col] = Math.random() < 0.8 ? 2 : 4
    let tile = createTile(board[cel.row][cel.col], cel.row, cel.col)


}
randomgenerate()
document.addEventListener("keydown", (e) => {
    if (e.key === 'ArrowUp') {
        up()
    }
    else if (e.key === 'ArrowDown') {
        down()
    }
    else if (e.key === 'ArrowLeft') {
        left()
    }
    else if (e.key === 'ArrowRight') {
        right()
    }
})

function up() {
    let moved = false;
    for (let col = 0; col < s; col++) {
        let up = 0, down = 0

        while (down < s && up < s && up <= down) {

            if (board[down][col] != 0 && up == down) {
                while (up < s && board[up][col] != 0) {
                    up++;
                    down = up + 1;
                }
            }
            if (down < s && board[down][col] != 0) {
                board[up][col] = board[down][col];
                board[down][col] = 0;

                slideupdowm(up, down, col)
                moved = true
                up++
            }
            down++;

        }
    }

    for (let col = 0; col < s; col++) {
        let up = 0, down = 1
        while (down < s && up < s && up <= down) {

            if (board[up][col] != 0 && board[up][col] == board[down][col]) {
                board[up][col] = board[up][col] * 2
                board[down][col] = 0
                mergetiles(up, down, col)
                moved = true

            }
            up++
            down++
        }
        up = 0, down = 1
        while (down < s && up < s && up <= down) {

            while (up < s && down < s && board[up][col] != 0) {
                up++;
                down = up + 1;
            }
            while (down < s && board[down][col] != 0) {
                down++;
            }
            if (down < s && up < s && board[up][col] == 0 && board[down][col] != 0 && board[up][col] == 0) {
                board[up][col] = board[down][col];
                board[down][col] = 0;
                slideupdowm(up, down, col)
                moved = true
            }
            up++
            down++
        }
    }
    if (moved) {
        setTimeout(() => {
            randomgenerate()
        }, 200)
    }
}



function down() {
    let moved = false;
    for (let col = 0; col < s; col++) {
        let up = s - 1, down = s - 1

        while (down >= 0 && up >= 0 && up >= down) {
            if (board[down][col] != 0 && up == down) {
                while (up >= 0 && board[up][col] != 0) {
                    up--;
                    down = up - 1;
                }
            }
            if (down >= 0 && up >= 0 && board[down][col] != 0) {
                board[up][col] = board[down][col];
                board[down][col] = 0;

                slideupdowm(up, down, col)
                moved = true
                up--
            }
            down--;

        }
    }
    for (let col = 0; col < s; col++) {
        let up = s - 1, down = s - 2
        while (down >= 0 && up >= 0 && up >= down) {

            if (board[up][col] != 0 && board[up][col] == board[down][col]) {
                board[up][col] = board[up][col] * 2
                board[down][col] = 0
                mergetiles(up, down, col)
                moved = true

            }
            up--
            down--
        }
        down--

        up = s - 1, down = s - 2
        while (down >= 0 && up >= 0 && up >= down) {

            while (up >= 0 && down >= 0 && board[up][col] != 0) {
                up--;
                down = up - 1;
            }
            while (down >= 0 && board[down][col] != 0) {
                down--;
            }
            if (down >= 0 && up >= 0 && board[down][col] != 0 && board[up][col] == 0) {
                board[up][col] = board[down][col];
                board[down][col] = 0;
                slideupdowm(up, down, col)
                moved = true
            }
            up--
            down--
        }
    }

    if (moved) {
        setTimeout(() => {
            randomgenerate()
        }, 200)
    }
}


function left() {
    let moved = false;
    for (let row = 0; row < s; row++) {
        let left = 0, right = 0

        while (right < s && left < s && left <= right) {
            if (board[row][right] != 0 && left == right) {
                while (left < s && board[row][left] != 0) {
                    left++;
                    right = left + 1;
                }
            }
            if (row < s && left < s && board[row][right] != 0) {
                board[row][left] = board[row][right];
                board[row][right] = 0;

                slideleftright(row, right, left)
                moved = true
                left++
            }
            right++;

        }
    }
    for (let row = 0; row < s; row++) {
        let left = 0, right = 1
        while (right < s && left < s && left <= right) {

            if (board[row][left] != 0 && board[row][left] == board[row][right]) {
                board[row][left] = board[row][left] * 2
                board[row][right] = 0
                mergetileslr(row, right, left)
                moved = true

            }
            left++
            right++
        }
        left = 0, right = 1
        while (right < s && left < s && left <= right) {

            while (left < s && board[row][left] != 0) {
                left++;
                right = left + 1;
            }
            while (right < s && board[row][right] != 0) {
                right++;
            }
            if (board[row][right] != 0 && board[row][left] == 0) {
                board[row][left] = board[row][right];
                board[row][right] = 0;
                slideleftright(row, right, left)
                moved = true
            }
            left++
            right++
        }
    }
    if (moved) {
        setTimeout(() => {
            randomgenerate()
        }, 200)
    }
}


function right() {
    let moved = false;
    for (let row = 0; row < s; row++) {
        let left = s - 1, right = s - 1

        while (right >= 0 && left >= 0 && left >= right) {
            if (board[row][right] != 0 && left == right) {
                while (left >= 0 && board[row][left] != 0) {
                    left--;
                    right = left - 1;
                }
            }
            if (row >= 0 && left >= 0 && board[row][right] != 0) {
                board[row][left] = board[row][right];
                board[row][right] = 0;

                slideleftright(row, right, left)
                moved = true
                left--
            }
            right--;

        }
    }
    for (let row = 0; row < s; row++) {
        let left = s - 1, right = s - 2
        while (right >= 0 && left >= 0 && left >= right) {

            if (board[row][left] != 0 && board[row][left] == board[row][right]) {
                board[row][left] = board[row][left] * 2
                board[row][right] = 0
                mergetileslr(row, right, left)
                moved = true

            }
            left--
            right--
        }
        left = s - 1, right = s - 2
        while (right >= 0 && left >= 0 && left >= right) {

            while (left >= 0 && board[row][left] != 0) {
                left--;
                right = left - 1;
            }
            while (right >= 0 && board[row][right] != 0) {
                right--;
            }
            if (board[row][right] != 0 && board[row][left] == 0) {
                board[row][left] = board[row][right];
                board[row][right] = 0;
                slideleftright(row, right, left)
                moved = true
            }
            left--
            right--
        }
    }
    if (moved) {
        setTimeout(() => {
            randomgenerate()
        }, 200)
    }
}



function slideupdowm(toRow, fromRow, col) {
    let tile = tiles[`${fromRow}-${col}`];
    if (!tile) return;

    moveTileFLIP(tile, toRow, col);

    tile.dataset.row = toRow;
    tile.innerHTML = board[toRow][col];
    tile.classList.remove(`tile-${board[fromRow][col]}`);
    tile.classList.add(`tile-${board[toRow][col]}`);
    tiles[`${toRow}-${col}`] = tile;
    delete tiles[`${fromRow}-${col}`];
}

function slideleftright(row, fromCol, toCol) {
    let tile = tiles[`${row}-${fromCol}`]
    if (!tile) return
    moveTileFLIP(tile, row, toCol)
    tile.dataset.col = toCol
    tile.innerHTML = board[row][toCol]
    tile.classList.remove(`tile-${board[row][fromCol]}`)
    tile.classList.add(`tile-${board[row][toCol]}`)
    tiles[`${row}-${toCol}`] = tile
    delete tiles[`${row}-${fromCol}`]

}
function mergetiles(toRow, fromRow, col) {
    let tileFrom = tiles[`${fromRow}-${col}`];
    let tileTo = tiles[`${toRow}-${col}`];

    if (tileFrom) {
        moveTileFLIP(tileFrom, toRow, col);
        setTimeout(() => {
            tileFrom.remove();
        }, 200);
        delete tiles[`${fromRow}-${col}`];
    }

    if (tileTo) {
        tileTo.innerHTML = board[toRow][col];
        tileTo.classList.remove(...tileTo.classList);
        tileTo.classList.add('tile', `tile-${board[toRow][col]}`);
    }
}
function mergetileslr(row, fromCol, toCol) {
    let tileFrom = tiles[`${row}-${fromCol}`];
    let tileTo = tiles[`${row}-${toCol}`];

    if (tileFrom) {
        moveTileFLIP(tileFrom, row, toCol);
        setTimeout(() => {
            tileFrom.remove();
        }, 200);
        delete tiles[`${row}-${fromCol}`];
    }

    if (tileTo) {
        tileTo.innerHTML = board[row][toCol];
        tileTo.classList.remove(...tileTo.classList);
        tileTo.classList.add('tile', `tile-${board[row][toCol]}`);
    }
}

function moveTileFLIP(tile, newRow, newCol) {
    const first = tile.getBoundingClientRect();

    tile.style.gridRow = newRow + 1;
    tile.style.gridColumn = newCol + 1;

    const last = tile.getBoundingClientRect();

    const dx = first.left - last.left;
    const dy = first.top - last.top;

    tile.style.transform = `translate(${dx}px, ${dy}px)`;
    tile.style.transition = 'none';

    requestAnimationFrame(() => {
        tile.style.transition = 'transform 0.2s ease-in-out';
        tile.style.transform = 'translate(0, 0)';
    });
}


