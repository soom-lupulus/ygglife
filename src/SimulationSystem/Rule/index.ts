import { RULE } from "@/constants";


class Rule {

    private rule: RULE
    constructor(rule?: RULE) {
        this.rule === rule || RULE["B3/S23"]
    }

    peek(){
        return this.rule
    }

    toggle(rule: RULE){
        this.rule = rule
    }

    
}

export default Rule