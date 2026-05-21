package com.cl.service.impl;

import org.springframework.stereotype.Service;
import java.util.Map;
import java.util.List;

import com.baomidou.mybatisplus.mapper.Wrapper;
import com.baomidou.mybatisplus.mapper.EntityWrapper;
import com.baomidou.mybatisplus.plugins.Page;
import com.baomidou.mybatisplus.service.impl.ServiceImpl;
import com.cl.utils.PageUtils;
import com.cl.utils.Query;


import com.cl.dao.TuoguandingdanDao;
import com.cl.entity.TuoguandingdanEntity;
import com.cl.service.TuoguandingdanService;
import com.cl.entity.view.TuoguandingdanView;

@Service("tuoguandingdanService")
public class TuoguandingdanServiceImpl extends ServiceImpl<TuoguandingdanDao, TuoguandingdanEntity> implements TuoguandingdanService {
	
	
    @Override
    public PageUtils queryPage(Map<String, Object> params) {
        Page<TuoguandingdanEntity> page = this.selectPage(
                new Query<TuoguandingdanEntity>(params).getPage(),
                new EntityWrapper<TuoguandingdanEntity>()
        );
        return new PageUtils(page);
    }
    
    @Override
	public PageUtils queryPage(Map<String, Object> params, Wrapper<TuoguandingdanEntity> wrapper) {
		  Page<TuoguandingdanView> page =new Query<TuoguandingdanView>(params).getPage();
	        page.setRecords(baseMapper.selectListView(page,wrapper));
	    	PageUtils pageUtil = new PageUtils(page);
	    	return pageUtil;
 	}
    
	@Override
	public List<TuoguandingdanView> selectListView(Wrapper<TuoguandingdanEntity> wrapper) {
		return baseMapper.selectListView(wrapper);
	}

	@Override
	public TuoguandingdanView selectView(Wrapper<TuoguandingdanEntity> wrapper) {
		return baseMapper.selectView(wrapper);
	}


}
