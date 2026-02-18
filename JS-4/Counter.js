let Counter={
    count:0,
    int(){
        this.count++;
        return this;
    },
    decr(){
        this.count;
        return this;
    },
    getCount(){
        console.log(this.Count);
        return this;
    }
}
Counter.incr().getCount().decr().getCount()