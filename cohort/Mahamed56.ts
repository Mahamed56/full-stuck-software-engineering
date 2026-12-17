export interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const member: CohortMember = {
  name: "Mahamed",
  location: "Nairobi, Kenya",
  goals: [
    "Barashada horumarinta full-stack TypeScript",
    "Dhisidda barnaamijyo web oo diyaar u ah isticmaalka",
    "Wadashaqeyn wanaagsan oo loo maro Git iyo pull requests",
  ],
  githubUrl: "https://github.com/Mahamed56",
};

export function introduce(member: CohortMember): string {
  return `Hi, I'm ${member.name} from ${member.location}, and my top goal is to ${member.goals[0].toLowerCase()}.`;
}

console.log(introduce(member));
