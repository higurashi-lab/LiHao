package com.cl.controller;

import java.math.BigDecimal;
import java.text.SimpleDateFormat;
import java.text.ParseException;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Calendar;
import java.util.Map;
import java.util.HashMap;
import java.util.Iterator;
import java.util.Date;
import java.util.List;
import javax.servlet.http.HttpServletRequest;

import com.cl.utils.ValidatorUtils;
import org.apache.commons.lang3.StringUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import com.baomidou.mybatisplus.mapper.EntityWrapper;
import com.baomidou.mybatisplus.mapper.Wrapper;
import com.cl.annotation.IgnoreAuth;

import com.cl.entity.ChongwuxinxiEntity;
import com.cl.entity.view.ChongwuxinxiView;

import com.cl.service.ChongwuxinxiService;
import com.cl.service.TokenService;
import com.cl.utils.PageUtils;
import com.cl.utils.R;
import com.cl.utils.MPUtil;
import com.cl.utils.CommonUtil;
import java.io.IOException;
import com.cl.service.StoreupService;
import com.cl.entity.StoreupEntity;

/**
 * 宠物信息（增强版 - 完整权限控制）
 * 后端接口
 * @author
 * @email
 * @date 2024-03-15 20:03:12
 */
@RestController
@RequestMapping("/chongwuxinxi")
public class ChongwuxinxiController {
    @Autowired
    private ChongwuxinxiService chongwuxinxiService;

    @Autowired
    private StoreupService storeupService;





    /**
     * 后端列表
     */
    @RequestMapping("/page")
    public R page(@RequestParam Map<String, Object> params,ChongwuxinxiEntity chongwuxinxi,
                  HttpServletRequest request){
        EntityWrapper<ChongwuxinxiEntity> ew = new EntityWrapper<ChongwuxinxiEntity>();

        // 获取当前登录用户ID
        Long userId = (Long) request.getSession().getAttribute("userId");
        String tableName = (String) request.getSession().getAttribute("tableName");

        // 如果是用户角色，只能查看自己的宠物信息
        if("yonghu".equals(tableName) && userId != null) {
            ew.eq("userid", userId);
        }

        PageUtils page = chongwuxinxiService.queryPage(params, MPUtil.sort(MPUtil.between(MPUtil.likeOrEq(ew, chongwuxinxi), params), params));

        return R.ok().put("data", page);
    }

    /**
     * 前端列表
     */
    @RequestMapping("/list")
    public R list(@RequestParam Map<String, Object> params,ChongwuxinxiEntity chongwuxinxi,
                  HttpServletRequest request){
        EntityWrapper<ChongwuxinxiEntity> ew = new EntityWrapper<ChongwuxinxiEntity>();

        // 获取当前登录用户ID
        Long userId = (Long) request.getSession().getAttribute("userId");
        String tableName = (String) request.getSession().getAttribute("tableName");

        // 如果是用户角色，只能查看自己的宠物信息
        if("yonghu".equals(tableName) && userId != null) {
            ew.eq("userid", userId);
        }

        PageUtils page = chongwuxinxiService.queryPage(params, MPUtil.sort(MPUtil.between(MPUtil.likeOrEq(ew, chongwuxinxi), params), params));
        return R.ok().put("data", page);
    }

    /**
     * 列表
     */
    @RequestMapping("/lists")
    public R list( ChongwuxinxiEntity chongwuxinxi){
        EntityWrapper<ChongwuxinxiEntity> ew = new EntityWrapper<ChongwuxinxiEntity>();
        ew.allEq(MPUtil.allEQMapPre( chongwuxinxi, "chongwuxinxi"));
        return R.ok().put("data", chongwuxinxiService.selectListView(ew));
    }

    /**
     * 查询
     */
    @RequestMapping("/query")
    public R query(ChongwuxinxiEntity chongwuxinxi){
        EntityWrapper< ChongwuxinxiEntity> ew = new EntityWrapper< ChongwuxinxiEntity>();
        ew.allEq(MPUtil.allEQMapPre( chongwuxinxi, "chongwuxinxi"));
        ChongwuxinxiView chongwuxinxiView =  chongwuxinxiService.selectView(ew);
        return R.ok("查询宠物信息成功").put("data", chongwuxinxiView);
    }

    /**
     * 后端详情
     */
    @RequestMapping("/info/{id}")
    public R info(@PathVariable("id") Long id, HttpServletRequest request){
        ChongwuxinxiEntity chongwuxinxi = chongwuxinxiService.selectById(id);

        // 权限验证：普通用户只能查看自己的数据
        Long userId = (Long) request.getSession().getAttribute("userId");
        String tableName = (String) request.getSession().getAttribute("tableName");

        if("yonghu".equals(tableName) && userId != null) {
            if(chongwuxinxi != null && !userId.equals(chongwuxinxi.getUserid())) {
                return R.error("无权查看他人的宠物信息");
            }
        }

        chongwuxinxi = chongwuxinxiService.selectView(new EntityWrapper<ChongwuxinxiEntity>().eq("id", id));
        return R.ok().put("data", chongwuxinxi);
    }

    /**
     * 前端详情
     */
    @RequestMapping("/detail/{id}")
    public R detail(@PathVariable("id") Long id, HttpServletRequest request){
        ChongwuxinxiEntity chongwuxinxi = chongwuxinxiService.selectById(id);

        // 权限验证：普通用户只能查看自己的数据
        Long userId = (Long) request.getSession().getAttribute("userId");
        String tableName = (String) request.getSession().getAttribute("tableName");

        if("yonghu".equals(tableName) && userId != null) {
            if(chongwuxinxi != null && !userId.equals(chongwuxinxi.getUserid())) {
                return R.error("无权查看他人的宠物信息");
            }
        }

        chongwuxinxi = chongwuxinxiService.selectView(new EntityWrapper<ChongwuxinxiEntity>().eq("id", id));
        return R.ok().put("data", chongwuxinxi);
    }




    /**
     * 后端保存
     */
    @RequestMapping("/save")
    public R save(@RequestBody ChongwuxinxiEntity chongwuxinxi, HttpServletRequest request){
        chongwuxinxi.setId(new Date().getTime()+new Double(Math.floor(Math.random()*1000)).longValue());

        // 自动设置当前登录用户ID
        Long userId = (Long) request.getSession().getAttribute("userId");
        if(userId != null) {
            chongwuxinxi.setUserid(userId);
        }

        //ValidatorUtils.validateEntity(chongwuxinxi);
        chongwuxinxiService.insert(chongwuxinxi);
        return R.ok();
    }

    /**
     * 前端保存
     */
    @RequestMapping("/add")
    public R add(@RequestBody ChongwuxinxiEntity chongwuxinxi, HttpServletRequest request){
        chongwuxinxi.setId(new Date().getTime()+new Double(Math.floor(Math.random()*1000)).longValue());

        // 自动设置当前登录用户ID
        Long userId = (Long) request.getSession().getAttribute("userId");
        if(userId != null) {
            chongwuxinxi.setUserid(userId);
        }

        //ValidatorUtils.validateEntity(chongwuxinxi);
        chongwuxinxiService.insert(chongwuxinxi);
        return R.ok();
    }



    /**
     * 修改
     */
    @RequestMapping("/update")
    @Transactional
    public R update(@RequestBody ChongwuxinxiEntity chongwuxinxi, HttpServletRequest request){
        // 权限验证：普通用户只能修改自己的数据
        Long userId = (Long) request.getSession().getAttribute("userId");
        String tableName = (String) request.getSession().getAttribute("tableName");

        if("yonghu".equals(tableName) && userId != null) {
            ChongwuxinxiEntity entity = chongwuxinxiService.selectById(chongwuxinxi.getId());
            if(entity != null && !userId.equals(entity.getUserid())) {
                return R.error("无权修改他人的宠物信息");
            }
        }

        //ValidatorUtils.validateEntity(chongwuxinxi);
        chongwuxinxiService.updateById(chongwuxinxi);//全部更新
        return R.ok();
    }





    /**
     * 删除
     */
    @RequestMapping("/delete")
    public R delete(@RequestBody Long[] ids, HttpServletRequest request){
        // 权限验证：普通用户只能删除自己的数据
        Long userId = (Long) request.getSession().getAttribute("userId");
        String tableName = (String) request.getSession().getAttribute("tableName");

        if("yonghu".equals(tableName) && userId != null) {
            for(Long id : ids) {
                ChongwuxinxiEntity entity = chongwuxinxiService.selectById(id);
                if(entity != null && !userId.equals(entity.getUserid())) {
                    return R.error("无权删除他人的宠物信息");
                }
            }
        }

        chongwuxinxiService.deleteBatchIds(Arrays.asList(ids));
        return R.ok();
    }










}