function chercherMultiple (n, multiple){
    res = []
    for (let i = 1; i <= n; i += 1){
        if (i % multiple === 0){
            res.push(i)
        }
    }
    return res
}

console.log(chercherMultiple(100, 2))