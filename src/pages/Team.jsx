import TeamMember from '../components/TeamMember.jsx'
import team from '../data/team.json'

const groups = [
  { title: 'Lab leadership', roles: ['Principal Investigator', 'Director of Operations and Innovation'] },
  { title: 'Students', roles: ['Doctoral Student', "Master's Student", 'Undergraduate Student'] },
  { title: 'External collaborators', roles: ['External Collaborator'] },
  { title: 'Faculty collaborators', roles: ['Faculty Collaborator'] },
]
const knownRoles = groups.flatMap((group) => group.roles)

export default function Team() {
  const principalInvestigator = team.find((member) => member.name === 'Adrienne Kline, MD, PhD' && member.role === 'Principal Investigator')

  return (
    <div className="page container">
      <div className="section-label">THE PEOPLE / OUR TEAM</div>
      <h1>Better together.</h1>
      <p className="page-lead">Meet the people behind TENSOR Lab.</p>
      <div className="content-divider" />
      {principalInvestigator && (
        <section className="principal-profile">
          {principalInvestigator.image && <img src={`${import.meta.env.BASE_URL}${principalInvestigator.image.replace(/^\/+/, '')}`} alt="Adrienne Kline, MD, PhD" />}
          <div>
            <h2>{principalInvestigator.name}</h2>
            <p>Dr. Kline is dually trained in medicine and engineering. She completed her undergraduate and PhD studies in engineering, focusing on artificial intelligence, multisensor fusion, and biorobotics. She later completed an MD and expanded her breadth of applications. She completed her postdoctoral training at Northwestern University before joining the faculty in June 2023.</p>
            <p>Her interests lie at the intersection of medicine and engineering, specifically in developing and leveraging algorithmic decision-making support for translational applications in medicine. Her work has led to novel imputation methods, noise and uncertainty modeling in AI, continual learning paradigms, multimodal data fusion, reinforcement learning-driven scheduling, and embodied AI focused on health applications.</p>
            <p>She is also the founder and CEO of Xtasis Inc. Through a multidisciplinary approach, she hopes to improve the efficiency and reliability with which medicine is practiced.</p>
          </div>
        </section>
      )}
      {team.length ? [...groups, { title: 'Other members', roles: [] }].map((group) => {
        const members = team.filter((member) => member !== principalInvestigator && (group.roles.length ? group.roles.includes(member.role) : !knownRoles.includes(member.role)))
        return members.length > 0 && <section className="team-section" key={group.title}><div className="page-section-heading"><h2>{group.title}</h2><p>{members.length} {members.length === 1 ? 'member' : 'members'}</p></div><div className="content-grid">{members.map((member) => <TeamMember key={member.name} member={member} />)}</div></section>
      }) : <p className="empty-state">Team profiles will be shared here soon.</p>}
    </div>
  )
}
